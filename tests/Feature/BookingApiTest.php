<?php

namespace Tests\Feature;

use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class BookingApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Carbon::setTestNow(Carbon::parse('2026-05-01 08:00:00'));
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();

        parent::tearDown();
    }

    private function actingAsSuperAdmin(): void
    {
        $this->actingAsSuperAdminWithTenantContext($this->defaultTenantId());
    }

    private function defaultTenantId(): int
    {
        return (int) DB::table('tenants')->where('slug', 'qbus-default')->value('id');
    }

    private function ensureDefaultRouteScope(int $tenantId): void
    {
        $routeExists = DB::table('routes')
            ->where('tenant_id', $tenantId)
            ->where('name', 'PINRANG - MAKASSAR')
            ->exists();

        if ($routeExists) {
            return;
        }

        DB::table('routes')->insert([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);
    }

    public function test_authenticated_user_can_get_schedules(): void
    {
        $this->actingAsSuperAdmin();

        $date = '2026-05-15';
        $dow = Carbon::createFromFormat('Y-m-d', $date)->dayOfWeek;

        $unitId = DB::table('category_armada')->insertGetId([
            'nama_kategori' => 'DD 1234 XX',
            'kapasitas' => 12,
            'status' => 'Aktif',
            'created_at' => now(),
        ]);

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $this->defaultTenantId(),
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        DB::table('schedules')->insert([
            'rute' => 'PINRANG - MAKASSAR',
            'dow' => $dow,
            'jam' => '09:00:00',
            'units' => 1,
            'unit_label' => 'Reguler',
            'unit_id' => $unitId,
            'created_at' => now(),
        ]);

        $segmentId = DB::table('segments')->insertGetId([
            'route_id' => $routeId,
            'rute' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'jam' => '09:00:00',
            'jam_pickups' => json_encode(['09:00', '09:30']),
            'harga' => 150000,
            'created_at' => now(),
        ]);

        $response = $this->getJson(route('api.bookings.schedules', [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => $date,
        ]));

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonCount(1, 'schedules')
            ->assertJsonPath('schedules.0.jam', '09:00')
            ->assertJsonPath('schedules.0.segment_matches.0.id', $segmentId)
            ->assertJsonPath('schedules.0.segment_matches.0.jam_pickups.0', '09:00')
            ->assertJsonPath('schedules.0.seats', 12)
            ->assertJsonPath('schedules.0.unit_options.0.unit_no', 1)
            ->assertJsonPath('schedules.0.unit_options.0.label', 'Reguler');
    }

    public function test_submit_booking_and_detect_conflict(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);
        $poolId = DB::table('pools')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'POOL PERWAKILAN PINRANG',
            'code' => 'PRG',
            'status' => 'active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('pool_route')->insert([
            'pool_id' => $poolId,
            'route_id' => $routeId,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $segmentId = DB::table('segments')->insertGetId([
            'route_id' => $routeId,
            'rute' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'jam' => '09:30:00',
            'harga' => 150000,
            'created_at' => now(),
        ]);

        $payload = [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
            'name' => 'RIDWAN',
            'phone' => '081234567890',
            'pickup_point' => 'Terminal',
            'address' => 'Pinrang',
            'pembayaran' => 'Belum Lunas',
            'segment_id' => $segmentId,
            'discount' => 10000,
            'seats' => ['1', '2'],
        ];

        $success = $this->postJson(route('api.bookings.submit'), $payload);
        $success->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('added', 2);

        $this->assertDatabaseCount('bookings', 2);
        $this->assertDatabaseCount('customers', 1);
        $this->assertDatabaseHas('bookings', [
            'route_id' => $routeId,
            'phone' => '081234567890',
        ]);
        $this->assertDatabaseHas('customers', [
            'pool_id' => $poolId,
            'phone' => '081234567890',
        ]);

        $conflict = $this->postJson(route('api.bookings.submit'), array_merge($payload, [
            'rute' => 'Pinrang -> Makassar',
            'seats' => ['1'],
            'discount' => 0,
        ]));

        $conflict->assertStatus(409)
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'conflict');
    }

    public function test_legacy_booking_is_not_read_or_updated_across_tenants_with_the_same_route_name(): void
    {
        $tenantId = $this->defaultTenantId();
        $otherTenantId = (int) DB::table('tenants')->insertGetId([
            'name' => 'Other Tenant',
            'slug' => 'other-booking-tenant',
            'status' => 'active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        foreach ([$tenantId, $otherTenantId] as $routeTenantId) {
            DB::table('routes')->insert([
                'tenant_id' => $routeTenantId,
                'name' => 'PINRANG - MAKASSAR',
                'origin' => 'PINRANG',
                'destination' => 'MAKASSAR',
                'created_at' => now(),
            ]);
        }

        $foreignBookingId = (int) DB::table('bookings')->insertGetId([
            'tenant_id' => $otherTenantId,
            'route_id' => null,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'seat' => '9',
            'name' => 'TENANT B PASSENGER',
            'phone' => '089999999999',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'price' => 150000,
            'discount' => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $this->actingAsSuperAdminWithTenantContext($tenantId);

        $this->getJson(route('api.bookings.seats-detail', [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
        ]))
            ->assertOk()
            ->assertJsonPath('details', []);

        $this->postJson(route('api.bookings.update'), [
            'booking_id' => $foreignBookingId,
            'pembayaran' => 'Lunas',
        ])->assertStatus(404);

        $this->assertDatabaseHas('bookings', [
            'id' => $foreignBookingId,
            'pembayaran' => 'Belum Lunas',
        ]);
    }

    public function test_submit_booking_accepts_distinct_passenger_data_per_seat(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);
        $poolId = DB::table('pools')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'POOL MULTI KURSI',
            'code' => 'MKS',
            'status' => 'active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('pool_route')->insert([
            'pool_id' => $poolId,
            'route_id' => $routeId,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $segmentOneId = DB::table('segments')->insertGetId([
            'route_id' => $routeId,
            'rute' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'jam' => '09:00:00',
            'harga' => 150000,
            'created_at' => now(),
        ]);
        $segmentTwoId = DB::table('segments')->insertGetId([
            'route_id' => $routeId,
            'rute' => 'PINRANG - PAREPARE',
            'origin' => 'PINRANG',
            'destination' => 'PAREPARE',
            'jam' => '09:30:00',
            'harga' => 100000,
            'created_at' => now(),
        ]);

        $response = $this->postJson(route('api.bookings.submit'), [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
            'passengers' => [
                [
                    'seat' => '2',
                    'name' => 'BUDI',
                    'phone' => '081111111111',
                    'pickup_point' => 'Terminal Pinrang',
                    'address' => 'Pinrang',
                    'segment_id' => $segmentOneId,
                    'pembayaran' => 'Belum Lunas',
                    'discount' => 10000,
                ],
                [
                    'seat' => '3',
                    'name' => 'SITI',
                    'phone' => '082222222222',
                    'pickup_point' => 'Hotel',
                    'address' => 'Makassar',
                    'segment_id' => $segmentTwoId,
                    'pembayaran' => 'Lunas',
                    'discount' => 5000,
                ],
            ],
        ]);

        $response->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('added', 2)
            ->assertJsonPath('booking_records.0.seat', '2')
            ->assertJsonPath('booking_records.1.seat', '3');

        $this->assertDatabaseHas('bookings', [
            'route_id' => $routeId,
            'seat' => '2',
            'name' => 'BUDI',
            'phone' => '081111111111',
            'segment_id' => $segmentOneId,
            'pembayaran' => 'Belum Lunas',
            'discount' => 10000,
        ]);
        $this->assertDatabaseHas('bookings', [
            'route_id' => $routeId,
            'seat' => '3',
            'name' => 'SITI',
            'phone' => '082222222222',
            'segment_id' => $segmentTwoId,
            'pembayaran' => 'Lunas',
            'discount' => 5000,
        ]);
        $this->assertDatabaseHas('customers', [
            'pool_id' => $poolId,
            'phone' => '081111111111',
        ]);
        $this->assertDatabaseHas('customers', [
            'pool_id' => $poolId,
            'phone' => '082222222222',
        ]);
    }

    public function test_update_booking_uses_route_id_for_normalized_route_variants(): void
    {
        $this->actingAsSuperAdmin();

        $routeId = DB::table('routes')->insertGetId([
            'name' => 'PINRANG -> MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        $trip = [
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'name' => 'RIDWAN',
            'phone' => '081234567890',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'price' => 150000,
            'discount' => 0,
            'created_at' => now(),
        ];

        DB::table('bookings')->insert(array_merge($trip, [
            'route_id' => $routeId,
            'rute' => 'PINRANG -> MAKASSAR',
            'seat' => '1',
        ]));
        $legacyBookingId = DB::table('bookings')->insertGetId(array_merge($trip, [
            'route_id' => null,
            'rute' => 'Pinrang - Makassar',
            'seat' => '2',
        ]));

        $conflict = $this->postJson(route('api.bookings.update'), [
            'booking_id' => $legacyBookingId,
            'rute' => 'Pinrang => Makassar',
            'seat' => '1',
        ]);

        $conflict->assertStatus(409)
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'Kursi sudah terpakai pada keberangkatan ini');

        $success = $this->postJson(route('api.bookings.update'), [
            'booking_id' => $legacyBookingId,
            'rute' => 'Pinrang => Makassar',
            'seat' => '3',
        ]);

        $success->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('booking_id', $legacyBookingId);

        $this->assertDatabaseHas('bookings', [
            'id' => $legacyBookingId,
            'route_id' => $routeId,
            'rute' => 'Pinrang => Makassar',
            'seat' => '3',
        ]);
    }

    public function test_update_booking_updates_segment_and_price_from_detail_popup(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        $segmentOldId = DB::table('segments')->insertGetId([
            'tenant_id' => $tenantId,
            'route_id' => $routeId,
            'rute' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'jam' => '09:00:00',
            'harga' => 150000,
            'created_at' => now(),
        ]);
        $segmentNewId = DB::table('segments')->insertGetId([
            'tenant_id' => $tenantId,
            'route_id' => $routeId,
            'rute' => 'PINRANG - PAREPARE',
            'origin' => 'PINRANG',
            'destination' => 'PAREPARE',
            'jam' => '07:30:00',
            'jam_pickups' => json_encode(['07:30', '08:45']),
            'harga' => 250000,
            'created_at' => now(),
        ]);

        $bookingId = (int) DB::table('bookings')->insertGetId([
            'tenant_id' => $tenantId,
            'route_id' => $routeId,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'seat' => 'A1',
            'name' => 'RIDWAN',
            'phone' => '081234567890',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'segment_id' => $segmentOldId,
            'price' => 150000,
            'discount' => 0,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $update = $this->postJson(route('api.bookings.update'), [
            'booking_id' => $bookingId,
            'segment_id' => $segmentNewId,
        ]);

        $update->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('trip_changed', false);

        $this->assertDatabaseHas('bookings', [
            'id' => $bookingId,
            'segment_id' => $segmentNewId,
            'price' => 250000,
        ]);

        $detail = $this->getJson(route('api.bookings.seats-detail', [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
        ]));

        $detail->assertOk()
            ->assertJsonPath('details.A1.segment_name', 'PINRANG - PAREPARE')
            ->assertJsonPath('details.A1.segment_jam', '07:30')
            ->assertJsonPath('details.A1.segment_jam_pickups.0', '07:30');
    }

    public function test_booked_seats_detail_includes_segment_time_and_display_name(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        $segmentId = DB::table('segments')->insertGetId([
            'route_id' => $routeId,
            'rute' => 'PINRANG - PAREPARE',
            'origin' => 'PINRANG',
            'destination' => 'PAREPARE',
            'jam' => '07:30:00',
            'jam_pickups' => json_encode(['07:30', '08:45']),
            'harga' => 75000,
            'created_at' => now(),
        ]);

        DB::table('bookings')->insert([
            'route_id' => $routeId,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'seat' => 'A1',
            'name' => 'RIDWAN',
            'phone' => '081234567890',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'segment_id' => $segmentId,
            'price' => 75000,
            'discount' => 0,
            'created_at' => now(),
        ]);

        $response = $this->getJson(route('api.bookings.seats-detail', [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
        ]));

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('details.A1.segment_name', 'PINRANG - PAREPARE')
            ->assertJsonPath('details.A1.segment_jam', '07:30')
            ->assertJsonPath('details.A1.segment_jam_pickups.0', '07:30')
            ->assertJsonPath('details.A1.segment_jam_pickups.1', '08:45');
    }

    public function test_booking_schedule_and_seats_detail_match_arrow_route_variants(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();
        $date = '2026-08-15';
        $dow = Carbon::createFromFormat('Y-m-d', $date)->dayOfWeek;

        $unitId = DB::table('category_armada')->insertGetId([
            'nama_kategori' => 'DD 7777 XX',
            'kapasitas' => 12,
            'status' => 'Aktif',
            'created_at' => now(),
        ]);

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG → MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        $scheduleId = DB::table('schedules')->insertGetId([
            'tenant_id' => $tenantId,
            'route_id' => 0,
            'rute' => 'PINRANG → MAKASSAR',
            'dow' => $dow,
            'jam' => '08:00:00',
            'units' => 1,
            'unit_label' => 'Reguler',
            'unit_id' => $unitId,
            'created_at' => now(),
        ]);

        $segmentId = DB::table('segments')->insertGetId([
            'tenant_id' => $tenantId,
            'route_id' => 0,
            'rute' => 'PINRANG → MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'jam' => '08:00:00',
            'jam_pickups' => json_encode(['08:00']),
            'harga' => 150000,
            'created_at' => now(),
        ]);

        DB::table('schedule_segment')->insert([
            'schedule_id' => $scheduleId,
            'segment_id' => $segmentId,
            'jam_pickup' => '08:00',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('bookings')->insert([
            'tenant_id' => $tenantId,
            'route_id' => 0,
            'rute' => 'PINRANG → MAKASSAR',
            'tanggal' => $date,
            'jam' => '08:00:00',
            'unit' => 1,
            'seat' => 'A1',
            'name' => 'RIDWAN',
            'phone' => '081234567890',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'segment_id' => $segmentId,
            'price' => 150000,
            'discount' => 0,
            'created_at' => now(),
        ]);

        $this->getJson(route('api.bookings.schedules', [
            'rute' => 'PINRANG -> MAKASSAR',
            'tanggal' => $date,
        ]))
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonCount(1, 'schedules')
            ->assertJsonPath('schedules.0.jam', '08:00')
            ->assertJsonPath('schedules.0.segment_matches.0.id', $segmentId);

        $this->getJson(route('api.bookings.seats-detail', [
            'rute' => 'PINRANG -> MAKASSAR',
            'tanggal' => $date,
            'jam' => '08:00',
            'unit' => 1,
        ]))
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('details.A1.name', 'RIDWAN')
            ->assertJsonPath('details.A1.segment_jam_pickups.0', '08:00');
    }

    public function test_schedules_only_return_matched_segments_no_route_fallback(): void
    {
        $this->actingAsSuperAdmin();

        $date = '2026-05-15';
        $dow = Carbon::createFromFormat('Y-m-d', $date)->dayOfWeek;

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $this->defaultTenantId(),
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        DB::table('schedules')->insert([
            'rute' => 'PINRANG - MAKASSAR',
            'dow' => $dow,
            'jam' => '07:00:00',
            'units' => 1,
            'unit_label' => 'Reguler',
            'created_at' => now(),
        ]);

        // Segment only has jam_pickups = ['10:00'] — does NOT match the schedule jam 07:00
        DB::table('segments')->insertGetId([
            'route_id' => $routeId,
            'rute' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'jam' => '10:00:00',
            'jam_pickups' => json_encode(['10:00']),
            'harga' => 150000,
            'created_at' => now(),
        ]);

        $response = $this->getJson(route('api.bookings.schedules', [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => $date,
        ]));

        $response->assertOk()
            ->assertJsonCount(1, 'schedules')
            ->assertJsonPath('schedules.0.jam', '07:00');

        // segment_matches must be empty — no fallback to all route segments
        $this->assertCount(0, $response->json('schedules.0.segment_matches'));
    }

    public function test_booked_seats_detail_segment_jam_pickups_come_from_segment_not_schedule(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        $segmentId = DB::table('segments')->insertGetId([
            'route_id' => $routeId,
            'rute' => 'PINRANG - PAREPARE',
            'origin' => 'PINRANG',
            'destination' => 'PAREPARE',
            'jam' => '07:30:00',
            'jam_pickups' => json_encode(['07:30', '08:45']),
            'harga' => 75000,
            'created_at' => now(),
        ]);

        // Schedule jam = 09:00 is intentionally different from segment jams
        DB::table('bookings')->insert([
            'route_id' => $routeId,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00', // schedule jam – should NOT appear in output
            'unit' => 1,
            'seat' => 'B1',
            'name' => 'TOTI',
            'phone' => '081900000001',
            'pickup_point' => 'Pinrang',
            'pembayaran' => 'Lunas',
            'status' => 'active',
            'segment_id' => $segmentId,
            'price' => 75000,
            'discount' => 0,
            'created_at' => now(),
        ]);

        $response = $this->getJson(route('api.bookings.seats-detail', [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
        ]));

        $response->assertOk()
            ->assertJsonPath('details.B1.segment_jam', '07:30')
            ->assertJsonPath('details.B1.segment_jam_pickups.0', '07:30')
            ->assertJsonPath('details.B1.segment_jam_pickups.1', '08:45');

        // The schedule jam (09:00) must NOT appear as segment_jam or in segment_jam_pickups
        $this->assertNotSame('09:00', $response->json('details.B1.segment_jam'));
        $this->assertNotContains('09:00', $response->json('details.B1.segment_jam_pickups'));
    }

    public function test_payment_only_update_does_not_require_complete_booking_fields(): void
    {
        $this->actingAsSuperAdmin();
        $this->ensureDefaultRouteScope($this->defaultTenantId());

        $bookingId = DB::table('bookings')->insertGetId([
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'seat' => '1',
            'name' => 'RIDWAN',
            'phone' => '081234567890',
            'pickup_point' => '',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'price' => 150000,
            'discount' => 0,
            'created_at' => now(),
        ]);

        $response = $this->postJson(route('api.bookings.update'), [
            'booking_id' => $bookingId,
            'pembayaran' => 'Lunas',
        ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('booking_id', $bookingId)
            ->assertJsonPath('pembayaran', 'Lunas');

        $this->assertDatabaseHas('bookings', [
            'id' => $bookingId,
            'pembayaran' => 'Lunas',
            'pickup_point' => '',
        ]);
    }

    public function test_empty_departure_rejects_existing_active_departure(): void
    {
        $this->actingAsSuperAdmin();
        $this->ensureDefaultRouteScope($this->defaultTenantId());

        $date = '2026-05-15';
        $dow = Carbon::createFromFormat('Y-m-d', $date)->dayOfWeek;

        DB::table('schedules')->insert([
            'rute' => 'PINRANG - MAKASSAR',
            'dow' => $dow,
            'jam' => '09:00:00',
            'units' => 1,
            'unit_label' => 'Unit 1',
            'created_at' => now(),
        ]);

        DB::table('trip_assignments')->insert([
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => $date,
            'jam' => '09:00:00',
            'unit' => 1,
            'status' => 'active',
            'created_at' => now(),
        ]);

        $response = $this->postJson(route('api.bookings.empty-departure'), [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => $date,
            'jam' => '09:00',
            'unit' => 1,
        ]);

        $response->assertStatus(409)
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'Keberangkatan untuk rute, tanggal, jam, dan unit ini sudah ada.');

        $this->assertDatabaseCount('trip_assignments', 1);
    }

    public function test_cancel_booking_marks_status_canceled(): void
    {
        $this->actingAsSuperAdmin();

        $bookingId = DB::table('bookings')->insertGetId([
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'seat' => '1',
            'name' => 'RIDWAN',
            'phone' => '081234567890',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'price' => 150000,
            'discount' => 0,
            'created_at' => now(),
        ]);

        $response = $this->postJson(route('api.bookings.cancel'), [
            'booking_id' => $bookingId,
            'reason' => 'Test cancel',
        ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('booking_id', $bookingId);

        $this->assertDatabaseHas('bookings', [
            'id' => $bookingId,
            'status' => 'canceled',
        ]);
    }

    public function test_cancel_booking_is_allowed_after_arrival_until_manifest_is_closed(): void
    {
        $this->actingAsSuperAdmin();

        $bookingId = DB::table('bookings')->insertGetId([
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'seat' => '2',
            'name' => 'PENUMPANG ARRIVED',
            'phone' => '081234567890',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Lunas',
            'status' => 'active',
            'price' => 150000,
            'discount' => 0,
            'created_at' => now(),
        ]);

        DB::table('trip_assignments')->insert([
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'status' => 'arrived',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $this->postJson(route('api.bookings.cancel'), [
            'booking_id' => $bookingId,
            'reason' => 'Cancel after arrival',
        ])->assertOk()->assertJsonPath('booking_id', $bookingId);

        $this->assertDatabaseHas('bookings', [
            'id' => $bookingId,
            'status' => 'canceled',
        ]);
    }

    public function test_cancel_departure_clears_assignment_meta(): void
    {
        $this->actingAsSuperAdmin();
        $this->ensureDefaultRouteScope($this->defaultTenantId());

        $driverId = DB::table('drivers')->insertGetId([
            'nama' => 'DRIVER BATAL',
            'phone' => '081200000002',
            'created_at' => now(),
        ]);

        $assignmentId = DB::table('trip_assignments')->insertGetId([
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'driver_id' => $driverId,
            'armada_id' => 99,
            'armada_nopol' => 'DD 9999 YY',
            'status' => 'active',
            'created_at' => now(),
        ]);

        $response = $this->postJson(route('api.bookings.cancel-departure'), [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
        ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('id', $assignmentId)
            ->assertJsonPath('status', 'canceled')
            ->assertJsonPath('driver_name', '-')
            ->assertJsonPath('armada_nopol', '-');

        $assignment = DB::table('trip_assignments')->where('id', $assignmentId)->first();

        $this->assertNotNull($assignment);
        $this->assertSame('canceled', $assignment->status);
        $this->assertNull($assignment->driver_id);
        $this->assertNull($assignment->armada_id);
        $this->assertNull($assignment->armada_nopol);
    }

    public function test_past_departure_stays_arrived_when_marked_arrived(): void
    {
        Carbon::setTestNow(Carbon::create(2026, 5, 16, 8, 0, 0));

        try {
            $this->actingAsSuperAdmin();
            $this->ensureDefaultRouteScope($this->defaultTenantId());

            $tanggal = now()->subDay()->format('Y-m-d');
            $driverId = DB::table('drivers')->insertGetId([
                'nama' => 'DRIVER TEST',
                'phone' => '081200000001',
                'created_at' => now(),
            ]);

            $assignmentId = DB::table('trip_assignments')->insertGetId([
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => $tanggal,
                'jam' => '09:00:00',
                'unit' => 1,
                'driver_id' => $driverId,
                'armada_nopol' => 'DD 1234 XX',
                'status' => 'active',
                'created_at' => now(),
            ]);

            $departResponse = $this->postJson(route('api.bookings.depart-departure'), [
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => $tanggal,
                'jam' => '09:00',
                'unit' => 1,
            ]);

            $departResponse->assertOk()
                ->assertJsonPath('success', true)
                ->assertJsonPath('id', $assignmentId)
                ->assertJsonPath('status', 'departed');

            $response = $this->postJson(route('api.bookings.arrive-departure'), [
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => $tanggal,
                'jam' => '09:00',
                'unit' => 1,
            ]);

            $response->assertOk()
                ->assertJsonPath('success', true)
                ->assertJsonPath('id', $assignmentId)
                ->assertJsonPath('status', 'arrived');

            $this->assertDatabaseHas('trip_assignments', [
                'id' => $assignmentId,
                'status' => 'arrived',
            ]);
        } finally {
            Carbon::setTestNow();
        }
    }

    public function test_closed_manifest_blocks_booking_and_assignment_edits(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        DB::table('routes')->insert([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        DB::table('schedules')->insert([
            'tenant_id' => $tenantId,
            'rute' => 'PINRANG - MAKASSAR',
            'dow' => Carbon::createFromFormat('Y-m-d', '2026-05-15')->dayOfWeek,
            'jam' => '09:00:00',
            'units' => 1,
            'unit_label' => 'Reguler',
            'created_at' => now(),
        ]);

        $driverId = DB::table('drivers')->insertGetId([
            'nama' => 'DRIVER LOCKED',
            'phone' => '081200000099',
            'created_at' => now(),
        ]);

        DB::table('armadas')->insert([
            'tenant_id' => $tenantId,
            'nopol' => 'DD 9999 ZZ',
            'created_at' => now(),
        ]);

        $bookingId = DB::table('bookings')->insertGetId([
            'tenant_id' => $tenantId,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'seat' => '1',
            'name' => 'PENUMPANG LOCK',
            'phone' => '081200000090',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'created_at' => now(),
        ]);

        $assignmentId = DB::table('trip_assignments')->insertGetId([
            'tenant_id' => $tenantId,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'driver_id' => $driverId,
            'armada_nopol' => 'DD 9999 ZZ',
            'status' => 'arrived',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $closePayload = ['rute' => 'PINRANG - MAKASSAR', 'tanggal' => '2026-05-15', 'jam' => '09:00', 'unit' => 1];
        $this->postJson(route('api.bookings.close-manifest'), $closePayload)
            ->assertStatus(422)->assertJsonPath('error', 'Semua pembayaran penumpang aktif harus lunas sebelum manifest ditutup.');
        DB::table('trip_assignments')->where('id', $assignmentId)->update(['driver_id' => null]);
        $this->postJson(route('api.bookings.close-manifest'), $closePayload)
            ->assertStatus(422)->assertJsonPath('error', 'Driver dan nomor polisi harus diisi sebelum manifest ditutup.');
        DB::table('trip_assignments')->where('id', $assignmentId)->update(['driver_id' => $driverId, 'armada_nopol' => null]);
        $this->postJson(route('api.bookings.close-manifest'), $closePayload)
            ->assertStatus(422)->assertJsonPath('error', 'Driver dan nomor polisi harus diisi sebelum manifest ditutup.');
        DB::table('trip_assignments')->where('id', $assignmentId)->update(['armada_nopol' => 'DD 9999 ZZ', 'status' => 'departed']);
        $this->postJson(route('api.bookings.close-manifest'), $closePayload)
            ->assertStatus(422)->assertJsonPath('error', 'Manifest hanya bisa ditutup setelah armada tiba.');
        DB::table('trip_assignments')->where('id', $assignmentId)->update(['status' => 'arrived']);
        DB::table('bookings')->where('id', $bookingId)->update(['pembayaran' => 'Lunas']);

        $closeResponse = $this->postJson(route('api.bookings.close-manifest'), [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
        ]);

        $closeResponse->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('status', 'closed');

        $this->assertDatabaseHas('trip_assignments', [
            'id' => $assignmentId,
            'status' => 'closed',
        ]);

        $bookingUpdate = $this->postJson(route('api.bookings.update'), [
            'booking_id' => $bookingId,
            'name' => 'PENUMPANG BARU',
        ]);

        $bookingUpdate->assertStatus(409)
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'Manifest sudah ditutup. Data booking tidak bisa diubah lagi.');

        $assignmentUpdate = $this->postJson(route('api.admin.assignments.save'), [
            'id' => $assignmentId,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00',
            'unit' => 1,
            'driver_id' => $driverId,
        ]);

        $assignmentUpdate->assertStatus(409)
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'Manifest sudah ditutup. Data assignment tidak bisa diubah lagi.');
    }

    public function test_arrived_manifest_allows_booking_edit_and_cancel_before_close(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        DB::table('routes')->insert([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        $bookingId = DB::table('bookings')->insertGetId([
            'tenant_id' => $tenantId,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'seat' => '1',
            'name' => 'PENUMPANG ARRIVED',
            'phone' => '081200000091',
            'pickup_point' => 'Terminal',
            'pembayaran' => 'Belum Lunas',
            'status' => 'active',
            'created_at' => now(),
        ]);

        DB::table('trip_assignments')->insert([
            'tenant_id' => $tenantId,
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => '2026-05-15',
            'jam' => '09:00:00',
            'unit' => 1,
            'armada_nopol' => 'DD 1234 AR',
            'status' => 'arrived',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $this->postJson(route('api.bookings.update'), [
            'booking_id' => $bookingId,
            'name' => 'PENUMPANG ARRIVED EDIT',
        ])
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseHas('bookings', [
            'id' => $bookingId,
            'name' => 'PENUMPANG ARRIVED EDIT',
        ]);

        $this->postJson(route('api.bookings.cancel'), [
            'booking_id' => $bookingId,
            'reason' => 'Cancel before manifest closed',
        ])
            ->assertOk()
            ->assertJsonPath('success', true);

        $this->assertDatabaseHas('bookings', [
            'id' => $bookingId,
            'status' => 'canceled',
        ]);
    }

    public function test_booking_updates_are_not_blocked_by_time_only_before_arrival(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        Carbon::setTestNow(Carbon::create(2026, 5, 17, 10, 0, 0));
        try {
            $routeId = DB::table('routes')->insertGetId([
                'tenant_id' => $tenantId,
                'name' => 'PINRANG - MAKASSAR',
                'origin' => 'PINRANG',
                'destination' => 'MAKASSAR',
                'created_at' => now(),
            ]);

            DB::table('schedules')->insert([
                'tenant_id' => $tenantId,
                'rute' => 'PINRANG - MAKASSAR',
                'dow' => Carbon::createFromFormat('Y-m-d', '2026-05-16')->dayOfWeek,
                'jam' => '10:00:00',
                'units' => 1,
                'unit_label' => 'Reguler',
                'created_at' => now(),
            ]);

            $bookingId = DB::table('bookings')->insertGetId([
                'tenant_id' => $tenantId,
                'route_id' => $routeId,
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => '2026-05-16',
                'jam' => '10:00:00',
                'unit' => 1,
                'seat' => '1',
                'name' => 'PENUMPANG AUTO',
                'phone' => '081200000091',
                'pickup_point' => 'Terminal',
                'pembayaran' => 'Belum Lunas',
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            DB::table('trip_assignments')->insert([
                'tenant_id' => $tenantId,
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => '2026-05-16',
                'jam' => '10:00:00',
                'unit' => 1,
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $response = $this->postJson(route('api.bookings.update'), [
                'booking_id' => $bookingId,
                'pembayaran' => 'Lunas',
            ]);

            $response->assertOk()
                ->assertJsonPath('success', true);

            $this->assertDatabaseHas('trip_assignments', [
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => '2026-05-16',
                'jam' => '10:00:00',
                'status' => 'active',
            ]);
            $this->assertDatabaseHas('bookings', [
                'id' => $bookingId,
                'pembayaran' => 'Lunas',
            ]);
        } finally {
            Carbon::setTestNow();
        }
    }

    public function test_expired_manifest_command_closes_only_arrived_and_fully_paid_departures(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        Carbon::setTestNow(Carbon::create(2026, 5, 17, 11, 0, 0));
        try {
            $driverId = DB::table('drivers')->insertGetId([
                'tenant_id' => $tenantId, 'nama' => 'DRIVER AUTO CLOSE', 'created_at' => now(),
            ]);
            foreach ([1, 2, 3, 4] as $unit) {
                DB::table('trip_assignments')->insert([
                    'tenant_id' => $tenantId,
                    'rute' => 'PINRANG - MAKASSAR',
                    'tanggal' => '2026-05-16',
                    'jam' => '10:00:00',
                    'unit' => $unit,
                    'driver_id' => $unit === 4 ? null : $driverId,
                    'armada_nopol' => 'DD 1234 AB',
                    'status' => $unit === 3 ? 'departed' : 'arrived',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            foreach ([
                [1, 'Lunas'],
                [2, 'Belum Lunas'],
                [3, 'Lunas'],
                [4, 'Lunas'],
            ] as [$unit, $payment]) {
                DB::table('bookings')->insert([
                    'tenant_id' => $tenantId,
                    'rute' => 'PINRANG - MAKASSAR',
                    'tanggal' => '2026-05-16',
                    'jam' => '10:00:00',
                    'unit' => $unit,
                    'seat' => '1',
                    'name' => 'PENUMPANG '.$unit,
                    'phone' => '08120000009'.$unit,
                    'pickup_point' => 'Terminal',
                    'pembayaran' => $payment,
                    'status' => 'active',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            $this->artisan('booking:close-expired-manifests')->assertSuccessful();

            $this->assertDatabaseHas('trip_assignments', [
                'unit' => 1,
                'status' => 'closed',
            ]);
            $this->assertDatabaseHas('trip_assignments', [
                'unit' => 2,
                'status' => 'arrived',
            ]);
            $this->assertDatabaseHas('trip_assignments', [
                'unit' => 3,
                'status' => 'departed',
            ]);
            $this->assertDatabaseHas('trip_assignments', [
                'unit' => 4,
                'status' => 'arrived',
            ]);
        } finally {
            Carbon::setTestNow();
        }
    }

    public function test_same_day_departure_stays_arrived_after_driver_and_nopol_are_set(): void
    {
        Carbon::setTestNow(Carbon::create(2026, 5, 31, 8, 0, 0));

        $tenantId = $this->defaultTenantId();
        try {
            $this->actingAsSuperAdmin();

            $tanggal = now()->format('Y-m-d');
            DB::table('routes')->insert([
                'tenant_id' => $tenantId,
                'name' => 'PINRANG - MAKASSAR',
                'origin' => 'PINRANG',
                'destination' => 'MAKASSAR',
                'created_at' => now(),
            ]);

            DB::table('schedules')->insert([
                'tenant_id' => $tenantId,
                'rute' => 'PINRANG - MAKASSAR',
                'dow' => Carbon::now()->dayOfWeek,
                'jam' => '23:59:00',
                'units' => 1,
                'unit_label' => 'Reguler',
                'created_at' => now(),
            ]);

            $driverId = DB::table('drivers')->insertGetId([
                'nama' => 'DRIVER HARI INI',
                'phone' => '081200000004',
                'created_at' => now(),
            ]);

            $assignmentId = DB::table('trip_assignments')->insertGetId([
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => $tanggal,
                'jam' => '23:59:00',
                'unit' => 1,
                'driver_id' => $driverId,
                'armada_nopol' => 'DD 5555 TT',
                'status' => 'active',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $depart = $this->postJson(route('api.bookings.depart-departure'), [
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => $tanggal,
                'jam' => '23:59',
                'unit' => 1,
            ]);

            $depart->assertOk()
                ->assertJsonPath('success', true)
                ->assertJsonPath('id', $assignmentId)
                ->assertJsonPath('status', 'departed');

            $response = $this->postJson(route('api.bookings.arrive-departure'), [
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => $tanggal,
                'jam' => '23:59',
                'unit' => 1,
            ]);

            $response->assertOk()
                ->assertJsonPath('success', true)
                ->assertJsonPath('id', $assignmentId)
                ->assertJsonPath('status', 'arrived');

            $this->assertDatabaseHas('trip_assignments', [
                'id' => $assignmentId,
                'status' => 'arrived',
            ]);
        } finally {
            Carbon::setTestNow();
        }
    }

    public function test_departure_cannot_be_marked_arrived_without_driver_and_nopol(): void
    {
        $this->actingAsSuperAdmin();
        $this->ensureDefaultRouteScope($this->defaultTenantId());

        $tanggal = now()->subDay()->format('Y-m-d');

        DB::table('trip_assignments')->insert([
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => $tanggal,
            'jam' => '09:00:00',
            'unit' => 1,
            'status' => 'active',
            'created_at' => now(),
        ]);

        $response = $this->postJson(route('api.bookings.arrive-departure'), [
            'rute' => 'PINRANG - MAKASSAR',
            'tanggal' => $tanggal,
            'jam' => '09:00',
            'unit' => 1,
        ]);

        $response->assertStatus(422)
            ->assertJsonPath('success', false)
            ->assertJsonPath('error', 'Armada hanya bisa ditandai tiba jika Driver dan Nopol sudah diisi.');
    }

    public function test_bulk_payment_update_marks_all_booking_rows_lunas_in_one_request(): void
    {
        $this->actingAsSuperAdmin();
        $tenantId = $this->defaultTenantId();

        $routeId = DB::table('routes')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'PINRANG - MAKASSAR',
            'origin' => 'PINRANG',
            'destination' => 'MAKASSAR',
            'created_at' => now(),
        ]);

        $bookingIds = [];
        foreach (['1', '2'] as $seat) {
            $bookingIds[] = DB::table('bookings')->insertGetId([
                'tenant_id' => $tenantId,
                'route_id' => $routeId,
                'rute' => 'PINRANG - MAKASSAR',
                'tanggal' => now()->toDateString(),
                'jam' => '09:00:00',
                'unit' => 1,
                'seat' => $seat,
                'name' => 'PENUMPANG '.$seat,
                'phone' => '0812000001'.$seat.$seat.$seat,
                'pickup_point' => 'Terminal',
                'pembayaran' => 'Belum Lunas',
                'status' => 'active',
                'price' => 150000,
                'discount' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        $response = $this->postJson(route('api.bookings.bulk-payment'), [
            'booking_ids' => $bookingIds,
            'pembayaran' => 'Lunas',
        ]);

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('payment_status', 'Lunas')
            ->assertJsonPath('updated_count', 2);

        foreach ($bookingIds as $bookingId) {
            $this->assertDatabaseHas('bookings', [
                'id' => $bookingId,
                'pembayaran' => 'Lunas',
            ]);
        }
    }
}
