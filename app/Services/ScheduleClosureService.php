<?php

namespace App\Services;

use App\Support\PoolScope;
use App\Support\SchemaCache;
use Carbon\CarbonImmutable;
use Illuminate\Database\Query\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ScheduleClosureService
{
    public function available(): bool
    {
        return SchemaCache::hasTable('schedule_closures');
    }

    // Acquire this before reading a trip inside a write transaction. A tenant
    // row also exists when a legacy booking has no corresponding schedule.
    public function lockTenant(int $tenantId): void
    {
        $tenant = DB::table('tenants')->where('id', $tenantId);
        if (DB::getDriverName() === 'sqlite') {
            // SQLite ignores FOR UPDATE. Reserve its writer lock before reads.
            $tenant->update(['id' => DB::raw('id')]);
        }
        abort_unless($tenant->lockForUpdate()->first(['id']), 404);
    }

    public function closedSlots(int $tenantId, array $ids, string $date): Collection
    {
        if ($ids === [] || ! $this->available()) {
            return collect();
        }

        $weekday = CarbonImmutable::parse($date)->dayOfWeek;

        return DB::table('schedule_closures')
            ->where('tenant_id', $tenantId)->whereIn('schedule_id', $ids)
            ->where('start_date', '<=', $date)
            ->where(fn (Builder $q) => $q->whereNull('end_date')->orWhere('end_date', '>=', $date))
            ->where(fn (Builder $q) => $q->where('repeats_weekly', true)->orWhere('start_date', $date))
            ->get(['schedule_id', 'unit_no', 'start_date'])
            ->filter(fn ($rule) => CarbonImmutable::parse($rule->start_date)->dayOfWeek === $weekday)
            ->groupBy('schedule_id')->map(fn ($rules) => $rules->pluck('unit_no')->map(fn ($n) => (int) $n)->all());
    }

    public function isClosed(int $tenantId, int $scheduleId, string $date, int $unitNo): bool
    {
        $closed = $this->closedSlots($tenantId, [$scheduleId], $date)->get($scheduleId, []);

        return in_array(0, $closed, true) || in_array($unitNo, $closed, true);
    }

    private function tripQuery(int $tenantId, string $route, int $routeId, int $dow, string $time): Builder
    {
        $minute = substr($time, 0, 5);
        $query = DB::table('schedules')->where('tenant_id', $tenantId)->where('dow', $dow)
            ->whereIn('jam', [$minute, $minute.':00']);
        PoolScope::applyRouteIdentity($query, $route, 'route_id', 'rute', $routeId);

        return $query;
    }

    public function assertBookable(int $tenantId, int $scheduleId, string $route, int $routeId, string $date, string $time, int $unit): void
    {
        $query = $this->tripQuery($tenantId, $route, $routeId, CarbonImmutable::parse($date)->dayOfWeek, $time);
        $matches = $query->when($scheduleId > 0, fn ($q) => $q->where('id', $scheduleId))->get(['id', 'units']);
        // Older internal API clients can book ad-hoc trips without a schedule.
        if ($matches->isEmpty() && $scheduleId === 0) {
            return;
        }
        $slots = $matches->filter(fn ($s) => $unit <= max(1, (int) $s->units));
        if ($slots->isEmpty()) {
            throw ValidationException::withMessages(['schedule_id' => 'Jadwal atau kendaraan telah berubah. Pilih jadwal kembali.']);
        }
        $closed = $this->closedSlots($tenantId, $slots->pluck('id')->all(), $date);
        foreach ($slots as $slot) {
            $units = $closed->get($slot->id, []);
            if (in_array(0, $units, true) || in_array($unit, $units, true)) {
                throw ValidationException::withMessages(['schedule_id' => 'Keberangkatan ini ditutup. Pilih tanggal, jadwal, atau kendaraan lain.']);
            }
        }
    }

    public function change(int $tenantId, int $id, array $data): void
    {
        abort_unless($this->available(), 503, 'Penutupan jadwal belum tersedia. Administrator perlu menjalankan migrasi database.');

        DB::transaction(function () use ($tenantId, $id, $data) {
            $this->lockTenant($tenantId);
            $query = DB::table('schedules')->where('tenant_id', $tenantId)->where('id', $id);
            PoolScope::applyRouteScope($query, 'route_id', 'rute');
            $schedule = $query->first();
            abort_unless($schedule, 404);
            $date = CarbonImmutable::parse($data['tanggal']);
            $unit = (int) $data['unit_no'];
            if (($data['action'] === 'close' && $date->dayOfWeek !== (int) $schedule->dow) || $unit > max(1, (int) $schedule->units)) {
                throw ValidationException::withMessages(['tanggal' => 'Pilih tanggal sesuai hari jadwal dan kendaraan yang tersedia.']);
            }
            $rules = DB::table('schedule_closures')->where('tenant_id', $tenantId)->where('schedule_id', $id)->where('unit_no', $unit);
            if ($data['action'] === 'reopen') {
                $rule = $rules->where('id', $data['closure_id'])->where('start_date', '<=', $data['tanggal'])
                    ->where(fn ($q) => $q->whereNull('end_date')->orWhere('end_date', '>=', $data['tanggal']))->first();
                if (! $rule || (! $rule->repeats_weekly && $rule->start_date !== $data['tanggal'])) {
                    throw ValidationException::withMessages(['tanggal' => 'Pilih tanggal yang masih termasuk dalam penutupan ini.']);
                }
                $lastDate = $rule->repeats_weekly ? $date->previous((int) $schedule->dow) : $date->subDay();
                $rules->update(['end_date' => $lastDate->toDateString(), 'updated_at' => now()]);

                return;
            }
            if ($this->tripQuery($tenantId, $schedule->rute, (int) $schedule->route_id, $date->dayOfWeek, $schedule->jam)->where('id', '!=', $id)->exists()) {
                throw ValidationException::withMessages(['schedule_id' => 'Ada jadwal dengan rute, hari, dan jam yang sama. Pisahkan jadwal duplikat terlebih dahulu.']);
            }
            $weekly = (bool) ($data['repeats_weekly'] ?? false);
            $overlap = $rules->where(fn ($q) => $q->whereNull('end_date')->orWhereColumn('end_date', '>=', 'start_date'))
                ->where(fn ($q) => $q->whereNull('end_date')->orWhere('end_date', '>=', $data['tanggal']))
                ->when(! $weekly, fn ($q) => $q->where('start_date', '<=', $data['tanggal']))->exists();
            if ($overlap) {
                throw ValidationException::withMessages(['tanggal' => 'Sudah ada penutupan untuk pilihan ini. Periksa tanggal dan daftar penutupan.']);
            }
            $this->assertNoReservations($schedule, $date, $unit, $weekly);
            DB::table('schedule_closures')->insert([
                'tenant_id' => $tenantId, 'schedule_id' => $id, 'unit_no' => $unit,
                'start_date' => $data['tanggal'], 'end_date' => $weekly ? null : $data['tanggal'],
                'repeats_weekly' => $weekly, 'created_at' => now(), 'updated_at' => now(),
            ]);
        }, 3);
    }

    private function assertNoReservations(object $schedule, CarbonImmutable $date, int $unit, bool $weekly): void
    {
        $time = substr($schedule->jam, 0, 5);
        $bookings = DB::table('bookings')->where('tenant_id', $schedule->tenant_id)
            ->whereIn('jam', [$time, $time.':00'])
            ->where(fn ($q) => $q->whereNull('status')->orWhereNotIn('status', ['canceled', 'cancelled']));
        PoolScope::applyRouteIdentity($bookings, $schedule->rute, 'route_id', 'rute', (int) $schedule->route_id);
        $requests = DB::table('public_booking_requests')->where('tenant_id', $schedule->tenant_id)
            ->where(function (Builder $q) use ($schedule, $time) {
                $q->where('schedule_id', $schedule->id);
                if ($schedule->route_id) {
                    $q->orWhere(fn ($trip) => $trip->where('route_id', $schedule->route_id)->whereIn('jam', [$time, $time.':00']));
                }
            })->where('status', 'pending')->where('hold_expires_at', '>', now());

        foreach (['booking' => $bookings, 'permintaan booking' => $requests] as $label => $query) {
            $query->when($unit > 0, fn ($q) => $q->where('unit', $unit))
                ->where('tanggal', $weekly ? '>=' : '=', $date->toDateString());
            if ($weekly) {
                $weekday = match (DB::getDriverName()) {
                    'pgsql' => 'extract(dow from tanggal)',
                    'sqlite' => "cast(strftime('%w', tanggal) as integer)",
                    default => '(dayofweek(tanggal) - 1)',
                };
                $query->whereRaw($weekday.' = ?', [$date->dayOfWeek]);
            }
            $conflict = $query->orderBy('tanggal')->first(['tanggal', 'unit']);
            if ($conflict) {
                throw ValidationException::withMessages(['tanggal' => "Ada {$label} aktif pada {$conflict->tanggal}, kendaraan {$conflict->unit}. Tangani {$label} tersebut sebelum menutup keberangkatan."]);
            }
        }
    }

    public function guardScheduleEdit(int $tenantId, ?object $existing, array $target): void
    {
        if (! $this->available()) {
            return;
        }

        $rules = DB::table('schedule_closures')->where('tenant_id', $tenantId)
            ->where(fn ($q) => $q->whereNull('end_date')->orWhere('end_date', '>=', today()->toDateString()))
            ->where(fn ($q) => $q->whereNull('end_date')->orWhereColumn('end_date', '>=', 'start_date'));
        $others = $this->tripQuery($tenantId, $target['rute'], (int) ($target['route_id'] ?? 0), $target['dow'], $target['jam'])
            ->when($existing, fn ($q) => $q->where('id', '!=', $existing->id))->select('id');
        if ((clone $rules)->whereIn('schedule_id', $others)->exists()) {
            throw ValidationException::withMessages(['jam' => 'Jam ini sudah memiliki jadwal dengan penutupan. Pilih jam lain.']);
        }
        if ($existing) {
            $own = $rules->where('schedule_id', $existing->id);
            $moved = $existing->rute !== $target['rute'] || (int) $existing->route_id !== (int) ($target['route_id'] ?? 0)
                || (int) $existing->dow !== $target['dow']
                || substr($existing->jam, 0, 5) !== substr($target['jam'], 0, 5);
            if ($own->when(! $moved, fn ($q) => $q->where('unit_no', '>', $target['units']))->exists()) {
                throw ValidationException::withMessages(['jam' => 'Buka kembali penutupan terkait sebelum mengubah jadwal atau menghapus kendaraan.']);
            }
        }
    }
}
