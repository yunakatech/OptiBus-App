<?php

namespace Tests\Feature;

use App\Models\User;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Tests\TestCase;

class PublicBookingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Carbon::setTestNow(Carbon::parse('2026-09-01 08:00:00'));
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    public function test_closure_is_enforced_on_cached_console_public_booking_and_reschedule(): void
    {
        [$tenant, $route, $schedule] = $this->fixture();
        $this->actingAsSuperAdminWithTenantContext($tenant);
        $this->withSession(['active_pool_id' => DB::table('pool_route')->where('route_id', $route)->value('pool_id')]);
        DB::table('schedules')->where('id', $schedule)->update(['units' => 2]);
        $trip = ['tanggal' => '2026-09-02', 'rute' => 'MAKASSAR - PAREPARE'];
        $listing = route('api.bookings.schedules', $trip);
        $this->getJson($listing)->assertOk()->assertJsonCount(2, 'schedules.0.unit_options');
        $url = route('api.admin.schedules.closures', $schedule);
        $rule = ['action' => 'close', 'tanggal' => $trip['tanggal'], 'unit_no' => 1, 'repeats_weekly' => true];
        $this->postJson($url, $rule)->assertOk();
        $this->getJson($listing)->assertOk()->assertJsonCount(1, 'schedules.0.unit_options')
            ->assertJsonPath('schedules.0.schedule_id', $schedule)->assertJsonPath('schedules.0.unit_options.0.unit_no', 2);
        $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default', 'tanggal' => $trip['tanggal'], 'route_id' => $route,
        ]))->assertOk()->assertJsonCount(1, 'schedules')->assertJsonPath('schedules.0.unit', 2);
        $public = route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']);
        $this->postJson($public, $this->requestPayload($route, $schedule))->assertUnprocessable()->assertJsonValidationErrors('schedule_id');
        $booking = $trip + ['schedule_id' => $schedule, 'jam' => '09:00', 'unit' => 1,
            'seat' => '1', 'name' => 'SITI', 'phone' => '08123456789', 'pickup_point' => 'Terminal'];
        $this->postJson(route('api.bookings.submit'), $booking)->assertUnprocessable()->assertJsonValidationErrors('schedule_id');
        $id = $this->postJson(route('api.bookings.submit'), [...$booking, 'unit' => 2])->assertCreated()->json('booking_ids.0');
        $this->postJson(route('api.bookings.update'), ['booking_id' => $id, 'schedule_id' => $schedule, 'unit' => 1])
            ->assertUnprocessable()->assertJsonValidationErrors('schedule_id');
        $this->assertDatabaseHas('bookings', ['id' => $id, 'unit' => 2]);
        $this->postJson($url, [...$rule, 'unit_no' => 0])->assertUnprocessable()->assertJsonValidationErrors('tanggal');
        $closure = DB::table('schedule_closures')->where('schedule_id', $schedule)->value('id');
        $this->postJson($url, [...$rule, 'action' => 'reopen', 'closure_id' => $closure, 'tanggal' => '2026-09-04'])->assertOk();
        $this->getJson($listing)->assertJsonCount(1, 'schedules.0.unit_options');
        $this->getJson(route('api.bookings.schedules', [...$trip, 'tanggal' => '2026-09-09']))->assertJsonCount(2, 'schedules.0.unit_options');
    }

    public function test_future_holds_duplicates_and_date_only_closure(): void
    {
        [$tenant, $route, $schedule] = $this->fixture();
        $public = route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']);
        $this->postJson($public, [...$this->requestPayload($route, $schedule), 'tanggal' => '2026-09-09'])->assertCreated();
        $this->actingAsSuperAdminWithTenantContext($tenant);
        $url = route('api.admin.schedules.closures', $schedule);
        $rule = ['action' => 'close', 'tanggal' => '2026-09-02', 'unit_no' => 0];
        $this->postJson($url, [...$rule, 'repeats_weekly' => true])->assertUnprocessable()
            ->assertJsonValidationErrors('tanggal');
        $duplicate = (array) DB::table('schedules')->find($schedule);
        unset($duplicate['id']);
        $other = DB::table('schedules')->insertGetId([...$duplicate, 'rute' => 'Nama rute lama']);
        $this->postJson($url, $rule)->assertUnprocessable()->assertJsonValidationErrors('schedule_id');
        DB::table('schedules')->where('id', $other)->update(['jam' => '10:00']);
        $this->postJson($url, $rule)->assertOk();
        $service = app(\App\Services\ScheduleClosureService::class);
        $this->assertTrue($service->isClosed($tenant, $schedule, '2026-09-02', 1));
        $this->assertFalse($service->isClosed($tenant, $other, '2026-09-02', 1));
        $this->assertFalse($service->isClosed($tenant, $schedule, '2026-09-09', 1));
        $this->postJson($url, [...$rule, 'action' => 'reopen', 'closure_id' => DB::table('schedule_closures')->value('id')])->assertOk();
        $this->assertFalse($service->isClosed($tenant, $schedule, '2026-09-02', 1));
        DB::table('public_booking_requests')->update(['hold_expires_at' => now()->subMinute()]);
        $this->postJson($url, [...$rule, 'repeats_weekly' => true])->assertOk();
    }

    public function test_closure_requires_management_permission_and_matching_tenant(): void
    {
        [$tenant, , $schedule] = $this->fixture();
        $rule = ['action' => 'close', 'tanggal' => '2026-09-02', 'unit_no' => 0];
        $url = route('api.admin.schedules.closures', $schedule);
        $this->actingAs(User::factory()->create(['tenant_id' => $tenant]));
        $this->postJson($url, $rule)->assertForbidden();
        $this->actingAsSuperAdminWithTenantContext($tenant);
        DB::table('schedules')->where('id', $schedule)->update(['tenant_id' => null]);
        $this->postJson($url, $rule)->assertNotFound();
        $this->assertDatabaseCount('schedule_closures', 0);
    }

    public function test_enabled_tenant_exposes_mobile_booking_page_and_availability(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();

        $this->get(route('public.booking.show', ['tenantSlug' => 'qbus-default']))
            ->assertSuccessful()
            ->assertInertia(fn ($page) => $page
                ->component('PublicBooking')
                ->where('tenant.slug', 'qbus-default')
                ->where('date_min', '2026-09-01'));

        $response = $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default',
            'tanggal' => '2026-09-02',
            'route_id' => $routeId,
        ]));

        $response->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('routes.0.id', $routeId)
            ->assertJsonPath('schedules.0.id', $scheduleId)
            ->assertJsonPath('schedules.0.layout.0.0', '1')
            ->assertJsonPath('schedules.0.seats.0.status', 'available');
    }

    public function test_public_availability_uses_the_configured_label_for_each_unit_slot(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        DB::table('schedules')->where('id', $scheduleId)->update([
            'units' => 2,
        ]);
        DB::table('schedule_units')->where('schedule_id', $scheduleId)->delete();

        $slotRows = [
            [
                'schedule_id' => $scheduleId,
                'unit_no' => 1,
                'label' => 'Armada Pagi',
                'created_at' => now(),
            ],
            [
                'schedule_id' => $scheduleId,
                'unit_no' => 2,
                'label' => 'Armada Siang',
                'created_at' => now(),
            ],
        ];
        if (Schema::hasColumn('schedule_units', 'tenant_id')) {
            $slotRows = array_map(
                fn (array $row): array => [...$row, 'tenant_id' => $tenantId],
                $slotRows,
            );
        }
        DB::table('schedule_units')->insert($slotRows);

        $response = $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default',
            'tanggal' => '2026-09-02',
            'route_id' => $routeId,
        ]));

        $response->assertOk()
            ->assertJsonPath('schedules.0.unit_label', 'Armada Pagi')
            ->assertJsonPath('schedules.1.unit_label', 'Armada Siang');
    }

    public function test_public_availability_closes_today_schedule_two_hours_before_departure(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        $date = '2026-09-01';
        DB::table('schedules')->where('id', $scheduleId)->update([
            'dow' => Carbon::parse($date)->dayOfWeek,
        ]);
        Carbon::setTestNow(Carbon::parse('2026-09-01 07:00:00'));

        $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default',
            'tanggal' => $date,
            'route_id' => $routeId,
        ]))->assertOk()
            ->assertJsonPath('schedules.0.booking_open', false)
            ->assertJsonPath('schedules.0.booking_cutoff_at', '2026-09-01T07:00:00+08:00');
    }

    public function test_public_request_is_rejected_at_the_two_hour_booking_cutoff(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        $date = '2026-09-01';
        DB::table('schedules')->where('id', $scheduleId)->update([
            'dow' => Carbon::parse($date)->dayOfWeek,
        ]);
        Carbon::setTestNow(Carbon::parse('2026-09-01 07:00:00'));

        $this->postJson(route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']), [
            ...$this->requestPayload($routeId, $scheduleId),
            'tanggal' => $date,
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('schedule_id');
    }

    public function test_public_request_holds_seats_until_two_hours_before_departure(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();

        $response = $this->postJson(
            route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']),
            $this->requestPayload($routeId, $scheduleId),
        )->assertCreated();

        $requestId = (int) $response->json('request_id');
        $this->assertSame(
            '2026-09-02 07:00:00',
            Carbon::parse((string) DB::table('public_booking_requests')->where('id', $requestId)->value('hold_expires_at'))->format('Y-m-d H:i:s'),
        );

        Carbon::setTestNow(Carbon::parse('2026-09-02 07:00:00'));
        $this->actingAsSuperAdminWithTenantContext($tenantId);
        $this->postJson(route('api.admin.public-booking-requests.approve', ['id' => $requestId]))
            ->assertConflict();
        $this->assertDatabaseHas('public_booking_requests', [
            'id' => $requestId,
            'status' => 'expired',
        ]);
    }

    public function test_public_request_holds_multiple_seats_and_is_visible_as_held(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        $payload = $this->requestPayload($routeId, $scheduleId);

        $response = $this->postJson(route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']), $payload);

        $response->assertCreated()
            ->assertJsonPath('success', true)
            ->assertJsonPath('status', 'pending')
            ->assertJsonPath('request_code', fn ($value) => str_starts_with((string) $value, 'PB-'));

        $requestId = (int) $response->json('request_id');
        $this->assertDatabaseHas('public_booking_requests', [
            'id' => $requestId,
            'tenant_id' => $tenantId,
            'status' => 'pending',
            'contact_name' => 'BUDI',
            'pickup_address' => 'Jl. Merdeka 1',
        ]);
        $this->assertDatabaseCount('public_booking_request_seats', 2);

        $availability = $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default',
            'tanggal' => '2026-09-02',
            'route_id' => $routeId,
        ]));

        $availability->assertJsonPath('schedules.0.seats.0.status', 'held')
            ->assertJsonPath('schedules.0.seats.1.status', 'held');
    }

    public function test_admin_pending_count_only_counts_requests_with_unexpired_holds(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        $request = $this->postJson(
            route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']),
            $this->requestPayload($routeId, $scheduleId),
        )->assertCreated();

        $this->actingAsSuperAdminWithTenantContext($tenantId);
        $response = $this->getJson(route('api.admin.public-booking-requests.count'))
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('pending_count', 1);

        $this->assertSame(['success', 'pending_count'], array_keys($response->json()));

        DB::table('public_booking_requests')
            ->where('id', (int) $request->json('request_id'))
            ->update(['hold_expires_at' => now()->subSecond()]);

        $this->getJson(route('api.admin.public-booking-requests.count'))
            ->assertOk()
            ->assertJsonPath('pending_count', 0);
    }

    public function test_admin_pending_count_requires_booking_view_permission(): void
    {
        $tenantId = (int) DB::table('tenants')->insertGetId([
            'name' => 'Limited Access Travel',
            'slug' => 'limited-access-'.uniqid(),
            'email' => 'limited@example.com',
            'status' => 'active',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $planId = (int) DB::table('plans')->where('slug', 'pro')->value('id');
        DB::table('subscriptions')->insert([
            'tenant_id' => $tenantId,
            'plan_id' => $planId,
            'status' => 'active',
            'starts_at' => now()->subDay()->toDateString(),
            'ends_at' => now()->addYear()->toDateString(),
            'billing_interval' => 'monthly',
            'grace_period_days' => 7,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        $user = User::factory()->create(['is_super_admin' => false]);
        DB::table('users')->where('id', $user->id)->update(['tenant_id' => $tenantId]);

        $this->actingAs($user->fresh());
        $this->getJson(route('api.admin.public-booking-requests.count'))
            ->assertForbidden();
    }

    public function test_public_booking_uses_segment_price_pickup_and_parent_route_schedule(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        $segmentPayload = [
            'route_id' => $routeId,
            'rute' => 'MAKASSAR - PAREPARE',
            'origin' => 'MAKASSAR',
            'destination' => 'MAROS',
            'jam' => '08:00:00',
            'jam_pickups' => json_encode(['08:00']),
            'harga' => 150000,
            'created_at' => now(),
        ];
        if (Schema::hasColumn('segments', 'tenant_id')) {
            $segmentPayload['tenant_id'] = $tenantId;
        }
        $segmentId = (int) DB::table('segments')->insertGetId($segmentPayload);
        DB::table('schedule_segment')->insert([
            'schedule_id' => $scheduleId,
            'segment_id' => $segmentId,
            'jam_pickup' => '08:00',
            'created_at' => now(),
            'updated_at' => now(),
        ]);
        DB::table('tenants')->where('id', $tenantId)->update([
            'public_booking_whatsapp' => '+62 811-2222-3333',
        ]);

        $availability = $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default',
            'tanggal' => '2026-09-02',
            'segment_id' => $segmentId,
        ]));
        $availability->assertOk()
            ->assertJsonPath('segments.0.id', $segmentId)
            ->assertJsonPath('segments.0.price', 150000)
            ->assertJsonPath('segments.0.pickup_times.0', '08:00')
            ->assertJsonPath('selected_route_id', $routeId)
            ->assertJsonPath('schedules.0.id', $scheduleId)
            ->assertJsonPath('schedules.0.segment.price', 150000)
            ->assertJsonPath('schedules.0.segment.pickup_time', '08:00');

        $response = $this->postJson(
            route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']),
            [...$this->requestPayload($routeId, $scheduleId), 'segment_id' => $segmentId],
        );

        $response->assertCreated()
            ->assertJsonPath('whatsapp_url', fn ($value) => str_starts_with((string) $value, 'https://wa.me/6281122223333?'));
        $requestId = (int) $response->json('request_id');
        $this->assertDatabaseHas('public_booking_requests', [
            'id' => $requestId,
            'segment_id' => $segmentId,
            'price' => 150000,
            'pickup_time' => '08:00',
        ]);

        DB::table('segments')->where('id', $segmentId)->update(['harga' => 200000]);
        $this->actingAsSuperAdminWithTenantContext($tenantId);
        $this->postJson(route('api.admin.public-booking-requests.approve', ['id' => $requestId]))
            ->assertOk()
            ->assertJsonPath('result.status', 'approved');

        $this->assertDatabaseHas('bookings', [
            'public_booking_request_id' => $requestId,
            'segment_id' => $segmentId,
            'price' => 150000,
        ]);
    }

    public function test_hidden_segment_is_excluded_from_public_booking_but_remains_operational(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        $segmentId = (int) DB::table('segments')->insertGetId([
            'tenant_id' => $tenantId,
            'route_id' => $routeId,
            'rute' => 'MAKASSAR - MAROS',
            'origin' => 'MAKASSAR',
            'destination' => 'MAROS',
            'jam' => '08:00:00',
            'jam_pickups' => json_encode(['08:00']),
            'harga' => 100000,
            'created_at' => now(),
        ]);
        DB::table('schedule_segment')->insert([
            'schedule_id' => $scheduleId,
            'segment_id' => $segmentId,
            'jam_pickup' => '08:00',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        DB::table('segments')->where('id', $segmentId)->update([
            'public_booking_enabled' => false,
        ]);

        $availability = $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default',
            'tanggal' => '2026-09-02',
        ]))->assertOk();

        $this->assertFalse(
            collect($availability->json('segments'))->contains('id', $segmentId),
        );
        $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default',
            'tanggal' => '2026-09-02',
            'segment_id' => $segmentId,
        ]))->assertNotFound();

        $this->assertDatabaseHas('segments', [
            'id' => $segmentId,
            'route_id' => $routeId,
            'public_booking_enabled' => 0,
        ]);
        $this->assertDatabaseHas('schedule_segment', [
            'schedule_id' => $scheduleId,
            'segment_id' => $segmentId,
        ]);
    }

    public function test_public_booking_whatsapp_button_is_empty_without_tenant_whatsapp(): void
    {
        [$routeId, $scheduleId] = array_slice($this->fixture(), 1);

        $response = $this->postJson(
            route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']),
            $this->requestPayload($routeId, $scheduleId),
        );

        $response->assertCreated()->assertJsonPath('whatsapp_url', null);
    }

    public function test_public_booking_page_exposes_help_link_for_configured_booking_whatsapp(): void
    {
        $tenantId = $this->defaultTestTenantId();
        DB::table('tenants')->where('id', $tenantId)->update([
            'public_booking_enabled' => true,
            'public_booking_whatsapp' => '0811-2222-3333',
        ]);

        $this->get(route('public.booking.show', ['tenantSlug' => 'qbus-default']))
            ->assertSuccessful()
            ->assertInertia(fn ($page) => $page->where(
                'tenant.support_whatsapp_url',
                fn ($url) => str_starts_with((string) $url, 'https://wa.me/6281122223333?'),
            ));
    }

    public function test_admin_can_save_public_booking_whatsapp_number(): void
    {
        $tenantId = $this->defaultTestTenantId();
        $this->actingAsSuperAdminWithTenantContext($tenantId);

        $this->postJson(route('api.admin.public-booking-settings.update'), [
            'enabled' => false,
            'whatsapp' => '+62 811-2222-3333',
        ])->assertOk()
            ->assertJsonPath('settings.tenant.whatsapp', '6281122223333');

        $this->assertDatabaseHas('tenants', [
            'id' => $tenantId,
            'public_booking_whatsapp' => '6281122223333',
        ]);
    }

    public function test_tenant_admin_can_upload_public_booking_logo_to_supabase_storage(): void
    {
        $tenantId = $this->defaultTestTenantId();
        config()->set('filesystems.disks.supabase.key', 'test-key');
        config()->set('filesystems.disks.supabase.secret', 'test-secret');
        config()->set('filesystems.disks.supabase.region', 'us-east-1');
        config()->set('filesystems.disks.supabase.bucket', 'avatars');
        config()->set('filesystems.disks.supabase.endpoint', 'https://project.test/storage/v1/s3');
        config()->set('filesystems.disks.supabase.url', 'https://project.test/storage/v1/object/public/avatars');
        Storage::fake('supabase');

        $oldPath = 'public-booking/logos/old-logo.png';
        Storage::disk('supabase')->put($oldPath, 'old-logo');
        DB::table('tenants')->where('id', $tenantId)->update([
            'public_booking_enabled' => true,
            'logo_url' => config('filesystems.disks.supabase.url').'/'.$oldPath,
        ]);

        $this->actingAsSuperAdminWithTenantContext($tenantId);
        $response = $this->post(route('api.admin.public-booking-settings.logo'), [
            'logo' => UploadedFile::fake()->image('new-logo.png'),
        ]);

        $response->assertOk()->assertJsonPath('success', true);

        $logoUrl = (string) $response->json('settings.tenant.logo_url');
        $this->assertStringContainsString('/storage/v1/object/public/avatars/', $logoUrl);
        $newPath = Str::after($logoUrl, '/storage/v1/object/public/avatars/');
        $this->assertNotSame('', $newPath);
        Storage::disk('supabase')->assertExists($newPath);
        Storage::disk('supabase')->assertMissing($oldPath);
    }

    public function test_public_booking_logo_upload_rejects_files_larger_than_two_mb(): void
    {
        $tenantId = $this->defaultTestTenantId();

        $this->actingAsSuperAdminWithTenantContext($tenantId);
        $this->post(route('api.admin.public-booking-settings.logo'), [
            'logo' => UploadedFile::fake()->image('large-logo.png')->size(2049),
        ], ['Accept' => 'application/json'])
            ->assertStatus(422)
            ->assertJsonValidationErrors('logo');
    }

    public function test_pool_admin_can_approve_public_request_into_official_bookings(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        $response = $this->postJson(route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']), $this->requestPayload($routeId, $scheduleId));
        $requestId = (int) $response->json('request_id');
        $this->actingAsSuperAdminWithTenantContext($tenantId);

        $this->postJson(route('api.admin.public-booking-requests.approve', ['id' => $requestId]))
            ->assertOk()
            ->assertJsonPath('result.status', 'approved')
            ->assertJsonCount(2, 'result.booking_ids');

        $this->assertDatabaseCount('bookings', 2);
        $this->assertDatabaseHas('bookings', [
            'tenant_id' => $tenantId,
            'public_booking_request_id' => $requestId,
            'name' => 'BUDI',
            'pembayaran' => 'Transfer',
        ]);
        $this->assertDatabaseHas('public_booking_requests', ['id' => $requestId, 'status' => 'approved']);
    }

    public function test_rejecting_public_request_releases_the_held_seats(): void
    {
        [$tenantId, $routeId, $scheduleId] = $this->fixture();
        $response = $this->postJson(route('api.public.booking.requests.store', ['tenantSlug' => 'qbus-default']), $this->requestPayload($routeId, $scheduleId));
        $requestId = (int) $response->json('request_id');
        $this->actingAsSuperAdminWithTenantContext($tenantId);

        $this->postJson(route('api.admin.public-booking-requests.reject', ['id' => $requestId]), ['reason' => 'Jadwal penuh'])
            ->assertOk()
            ->assertJsonPath('result.status', 'rejected');

        $availability = $this->getJson(route('api.public.booking.availability', [
            'tenantSlug' => 'qbus-default',
            'tanggal' => '2026-09-02',
            'route_id' => $routeId,
        ]));
        $availability->assertJsonPath('schedules.0.seats.0.status', 'available');
    }

    public function test_disabled_tenant_does_not_expose_public_booking_page(): void
    {
        DB::table('tenants')->where('slug', 'qbus-default')->update(['public_booking_enabled' => false]);

        $this->get(route('public.booking.show', ['tenantSlug' => 'qbus-default']))->assertNotFound();
    }

    /** @return array{0: int, 1: int, 2: int} */
    private function fixture(): array
    {
        $tenantId = $this->defaultTestTenantId();
        DB::table('tenants')->where('id', $tenantId)->update([
            'public_booking_enabled' => true,
            'phone' => '08123456789',
        ]);
        $routeId = (int) DB::table('routes')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'MAKASSAR - PAREPARE',
            'origin' => 'MAKASSAR',
            'destination' => 'PAREPARE',
            'created_at' => now(),
        ]);
        $poolId = (int) DB::table('pools')->insertGetId([
            'tenant_id' => $tenantId,
            'name' => 'Pool Makassar',
            'code' => 'MKS-'.uniqid(),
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
        $date = '2026-09-02';
        $scheduleId = (int) DB::table('schedules')->insertGetId([
            'tenant_id' => $tenantId,
            'route_id' => $routeId,
            'rute' => 'MAKASSAR - PAREPARE',
            'dow' => Carbon::parse($date)->dayOfWeek,
            'jam' => '09:00:00',
            'units' => 1,
            'unit_label' => 'Bus Pagi',
            'layout' => json_encode([['1', '2'], ['3', '4']]),
            'created_at' => now(),
        ]);

        return [$tenantId, $routeId, $scheduleId];
    }

    /** @return array<string, mixed> */
    private function requestPayload(int $routeId, int $scheduleId): array
    {
        return [
            'route_id' => $routeId,
            'schedule_id' => $scheduleId,
            'tanggal' => '2026-09-02',
            'unit' => 1,
            'contact_name' => 'BUDI',
            'phone' => '08123456789',
            'pickup_address' => 'Jl. Merdeka 1',
            'payment_method' => 'Transfer',
            'notes' => 'Dekat gerbang utama',
            'passengers' => [
                ['seat' => '1', 'passenger_name' => 'BUDI'],
                ['seat' => '2', 'passenger_name' => 'SITI'],
            ],
        ];
    }
}
