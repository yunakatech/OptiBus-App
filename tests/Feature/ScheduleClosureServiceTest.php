<?php

namespace Tests\Feature;

use App\Services\ScheduleClosureService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ScheduleClosureServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_an_overlapping_booking_transaction_must_retry_and_observes_the_committed_closure(): void
    {
        $database = tempnam(sys_get_temp_dir(), 'closure-race');
        $original = DB::getDefaultConnection();
        $connections = ['closure_writer', 'booking_writer'];
        foreach ($connections as $name) {
            config(["database.connections.$name" => ['driver' => 'sqlite', 'database' => $database, 'busy_timeout' => 0]]);
        }
        $service = app(ScheduleClosureService::class);
        try {
            DB::setDefaultConnection('closure_writer');
            DB::statement('CREATE TABLE tenants (id integer primary key)');
            DB::statement('CREATE TABLE schedules (id integer primary key, tenant_id integer, route_id integer, rute text, dow integer, jam text, units integer)');
            DB::table('tenants')->insert(['id' => 1]);
            DB::table('schedules')->insert(['id' => 7, 'tenant_id' => 1, 'route_id' => 3, 'rute' => 'A - B', 'dow' => 2, 'jam' => '09:00', 'units' => 1]);
            (require database_path('migrations/2026_12_01_000000_create_schedule_closures_table.php'))->up();
            DB::beginTransaction();
            $service->lockTenant(1);
            DB::table('schedule_closures')->insert(['tenant_id' => 1, 'schedule_id' => 7, 'unit_no' => 0,
                'start_date' => '2026-12-01', 'end_date' => '2026-12-01', 'repeats_weekly' => false]);

            DB::setDefaultConnection('booking_writer');
            try {
                DB::transaction(fn () => $service->lockTenant(1));
                $this->fail('The second connection acquired an uncommitted departure lock.');
            } catch (\Illuminate\Database\QueryException $exception) {
                $this->assertStringContainsString('locked', $exception->getMessage());
            }
            DB::connection('closure_writer')->commit();

            $this->expectException(\Illuminate\Validation\ValidationException::class);
            DB::transaction(function () use ($service) {
                $service->lockTenant(1);
                $service->assertBookable(1, 7, 'A - B', 3, '2026-12-01', '09:00', 1);
            });
        } finally {
            DB::setDefaultConnection($original);
            foreach ($connections as $name) {
                DB::purge($name);
            }
            unlink($database);
        }
    }

    public function test_single_and_weekly_closures_are_scoped_to_tenant_schedule_and_slot(): void
    {
        DB::table('schedule_closures')->insert([
            ['tenant_id' => 1, 'schedule_id' => 7, 'unit_no' => 2, 'start_date' => '2026-12-01', 'end_date' => null, 'repeats_weekly' => false],
            ['tenant_id' => 1, 'schedule_id' => 8, 'unit_no' => 0, 'start_date' => '2026-12-01', 'end_date' => '2026-12-14', 'repeats_weekly' => true],
        ]);

        $service = app(ScheduleClosureService::class);
        $this->assertTrue($service->isClosed(1, 7, '2026-12-01', 2));
        $this->assertFalse($service->isClosed(1, 7, '2026-12-01', 1));
        $this->assertFalse($service->isClosed(2, 7, '2026-12-01', 2));
        $this->assertTrue($service->isClosed(1, 8, '2026-12-08', 1));
        $this->assertFalse($service->isClosed(1, 8, '2026-12-09', 1));
        $this->assertFalse($service->isClosed(1, 8, '2026-12-15', 1));
    }
}
