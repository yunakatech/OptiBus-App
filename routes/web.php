<?php

use App\Http\Controllers\AdminOpsController;
use App\Http\Controllers\AdminOpsFlowsController;
use App\Http\Controllers\AdminOpsMasterController;
use App\Http\Controllers\AdminOpsSaasController;
use App\Http\Controllers\Api\AdminOpsApiController;
use App\Http\Controllers\Api\AdminPublicBookingApiController;
use App\Http\Controllers\Api\BookingApiController;
use App\Http\Controllers\Api\OperationsApiController;
use App\Http\Controllers\Api\PaymentWebhookController;
use App\Http\Controllers\Api\PublicApiController;
use App\Http\Controllers\Api\PublicBookingApiController;
use App\Http\Controllers\Auth\GoogleAuthController;
use App\Http\Controllers\Auth\OnboardingController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\CharterDocumentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LuggageDocumentController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\PlatformDashboardController;
use App\Http\Controllers\PublicBookingAdminController;
use App\Http\Controllers\PublicBookingController;
use App\Http\Controllers\PublicController;
use App\Http\Controllers\SoloDriverController;
use App\Http\Controllers\StaticAssetController;
use App\Http\Controllers\SubscriptionPaymentController;
use App\Http\Controllers\UserPreferenceController;
use App\Http\Middleware\RedirectBrowserApiRequests;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Google OAuth
Route::get('auth/google/redirect', [GoogleAuthController::class, 'redirect'])->name('google.redirect');
Route::get('auth/google/callback', [GoogleAuthController::class, 'callback'])->name('google.callback');

// Onboarding for Google OAuth users
Route::middleware(['auth'])->group(function () {
    Route::get('onboarding', [OnboardingController::class, 'show'])->name('onboarding');
    Route::post('onboarding', [OnboardingController::class, 'store'])->name('onboarding.store');
});

// Public landing page — no auth required
Route::get('/', [PublicController::class, 'welcome'])->name('home');

// Public pricing page — no auth required
Route::get('pricing', [PublicController::class, 'pricing'])->name('pricing');

// Public tenant booking — no authentication required.
Route::get('book/{tenantSlug}', [PublicBookingController::class, 'show'])
    ->where('tenantSlug', '[a-z0-9-]+')
    ->name('public.booking.show');
Route::get('api/public/booking/{tenantSlug}/availability', [PublicBookingApiController::class, 'availability'])
    ->where('tenantSlug', '[a-z0-9-]+')
    ->middleware('throttle:60,1')
    ->name('api.public.booking.availability');
Route::post('api/public/booking/{tenantSlug}/requests', [PublicBookingApiController::class, 'store'])
    ->where('tenantSlug', '[a-z0-9-]+')
    ->middleware('throttle:10,1')
    ->name('api.public.booking.requests.store');

// Public API — no auth required
Route::get('api/plans', [PublicApiController::class, 'plans'])->name('api.plans');
Route::post('api/webhooks/mayar/{token}', [PaymentWebhookController::class, 'mayar'])
    ->where('token', '[A-Za-z0-9_-]{32,128}')
    ->middleware('throttle:mayar-webhook')
    ->name('api.webhooks.mayar');

Route::get('api/build/{path}', static fn (string $path) => redirect()->to('/build/'.ltrim($path, '/'), 302))
    ->where('path', '.*')
    ->name('api.build.redirect');

Route::get('style.css', [StaticAssetController::class, 'style'])->name('style.css');

// Platform Admin Dashboard (SaaS metrics — super admin only)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('platform/dashboard', PlatformDashboardController::class)
        ->middleware('permission:platform.manage')
        ->name('platform.dashboard');
});

Route::middleware(['auth', 'verified', 'subscription.active'])->group(function () {
    Route::get('admin-ops', static function (Request $request) {
        abort_unless($request->query('tab') === 'reports', 404);

        return redirect()->route('report.index', $request->except('tab'));
    });
    Route::patch('api/user/ui-preferences', [UserPreferenceController::class, 'update'])->name('user.ui_preferences.update');
    Route::get('dashboard', DashboardController::class)->middleware('permission:dashboard.view')->name('dashboard');
    Route::get('menu', fn () => Inertia::render('Menu'))->name('menu.index');
    Route::get('bookings', BookingController::class)->middleware('permission:booking.view')->name('bookings.index');
    Route::get('bookings/detail/{groupKey}', BookingController::class)->middleware('permission:booking.view')->name('bookings.detail');
    Route::get('bookings/manifest/{groupKey}/print', [BookingController::class, 'printManifest'])->middleware('permission:booking.print')->middleware('feature:booking.manifest')->name('bookings.manifest.print');
    Route::get('bookings/manifest/{groupKey}/pdf', [BookingController::class, 'downloadManifestPdf'])->middleware('permission:booking.print')->middleware('feature:booking.manifest')->name('bookings.manifest.pdf');
    Route::get('bookings/ticket/{bookingId}/print', [BookingController::class, 'printTicket'])->middleware('permission:booking.print')->middleware('feature:booking.ticket_print')->name('bookings.ticket.print');
    Route::get('bookings/ticket/{bookingId}/pdf', [BookingController::class, 'downloadTicketPdf'])->middleware('permission:booking.print')->middleware('feature:booking.ticket_print')->name('bookings.ticket.pdf');
    Route::get('booking-console', BookingController::class)->middleware('permission:booking.view')->name('booking-console.index');
    Route::get('booking-requests', [PublicBookingAdminController::class, 'inbox'])->middleware('permission:booking.view')->name('booking-requests.index');
    Route::get('settings/booking-online', [PublicBookingAdminController::class, 'settings'])->middleware('permission:booking.public.manage')->name('settings.booking-online');
    Route::get('payments', PaymentController::class)->middleware('permission:payment.update,booking.update,charter.update,luggage.update')->name('payments.index');
    Route::get('payments/export', [PaymentController::class, 'export'])->middleware('permission:payment.update,booking.update,charter.update,luggage.update')->middleware('feature:report.export_csv')->name('payments.export');
    Route::get('charters', AdminOpsFlowsController::class)->middleware('permission:charter.view')->defaults('tab', 'charters')->defaults('locked', true)->name('charters.index');
    Route::get('charters/form', AdminOpsFlowsController::class)->middleware('permission:charter.create')->defaults('tab', 'charters')->defaults('mode', 'form')->defaults('locked', true)->name('charters.form');
    Route::get('charters/view/{id}', AdminOpsFlowsController::class)->middleware('permission:charter.view')->defaults('tab', 'charters')->defaults('mode', 'view')->defaults('locked', true)->name('charters.view');
    Route::get('charters/{id}/invoice/print', [CharterDocumentController::class, 'print'])->middleware('permission:charter.print')->middleware('feature:charter.invoice_print')->name('charters.invoice.print');
    Route::get('charters/{id}/invoice/pdf', [CharterDocumentController::class, 'pdf'])->middleware('permission:charter.print')->middleware('feature:charter.invoice_print')->name('charters.invoice.pdf');
    Route::get('luggages', AdminOpsFlowsController::class)->middleware('permission:luggage.view')->defaults('tab', 'luggages')->defaults('locked', true)->name('luggages.index');
    Route::get('luggages/form', AdminOpsFlowsController::class)->middleware('permission:luggage.create')->defaults('tab', 'luggages')->defaults('mode', 'form')->defaults('locked', true)->name('luggages.form');
    Route::get('luggages/{id}/print', [LuggageDocumentController::class, 'print'])->middleware('permission:luggage.print')->middleware('feature:luggage.resi_print')->name('luggages.print');
    Route::get('luggages/{id}/pdf', [LuggageDocumentController::class, 'pdf'])->middleware('permission:luggage.print')->middleware('feature:luggage.resi_print')->name('luggages.pdf');
    Route::get('report', AdminOpsController::class)->middleware('permission:report.view')->defaults('tab', 'reports')->defaults('locked', true)->name('report.index');
    Route::get('reports', AdminOpsController::class)->middleware('permission:report.view')->defaults('tab', 'reports')->defaults('locked', true)->name('reports.index');
    Route::get('settings/rute-induk', AdminOpsController::class)->middleware('permission:master.view')->defaults('tab', 'routes')->defaults('locked', true)->name('settings.routes');
    Route::get('settings/jadwal', AdminOpsController::class)->middleware('permission:master.view')->defaults('tab', 'schedules')->defaults('locked', true)->name('settings.schedules');
    Route::get('settings/driver', AdminOpsController::class)->middleware('permission:driver.view')->defaults('tab', 'drivers')->defaults('locked', true)->name('settings.drivers');
    Route::get('settings/tarif-bagasi', AdminOpsController::class)->middleware('permission:master.view')->defaults('tab', 'services')->defaults('locked', true)->name('settings.services');
    Route::get('settings/segments', AdminOpsController::class)->middleware('permission:master.view')->defaults('tab', 'segments')->defaults('locked', true)->name('settings.segments');
    Route::redirect('admin/charters', 'charters');
    Route::redirect('admin/luggages', 'luggages');
    Route::get('admin/luggage-services', static function (Request $request, AdminOpsApiController $controller) {
        if ($request->expectsJson() || $request->ajax()) {
            return $controller->luggageServicesIndex();
        }

        return redirect()->to('/settings/tarif-bagasi');
    })->middleware('permission:master.view')->name('admin/luggage-services');
    Route::post('admin/luggage-services', [AdminOpsApiController::class, 'luggageServicesSave'])
        ->middleware('permission:luggage.category.manage')
        ->name('admin/luggage-services.save');
    Route::delete('admin/luggage-services/{id}', [AdminOpsApiController::class, 'luggageServicesDelete'])
        ->middleware('permission:luggage.category.manage')
        ->name('admin/luggage-services.delete');
    Route::redirect('admin/customers', 'settings/customers');
    Route::redirect('admin/admin-ops/customers', 'settings/customers');
    Route::get('admin/routes', static function (Request $request, AdminOpsApiController $controller) {
        if ($request->expectsJson() || $request->ajax()) {
            return $controller->routesIndex();
        }

        return redirect()->to('/settings/rute-induk');
    })->middleware('permission:master.view')->name('admin/routes');
    Route::post('admin/routes', [AdminOpsApiController::class, 'routesSave'])
        ->middleware('permission:master.manage')
        ->name('admin/routes.save');
    Route::delete('admin/routes/{id}', [AdminOpsApiController::class, 'routesDelete'])
        ->middleware('permission:master.manage')
        ->name('admin/routes.delete');
    Route::get('admin/schedules', static function (Request $request, AdminOpsApiController $controller) {
        if ($request->expectsJson() || $request->ajax()) {
            return $controller->schedulesIndex($request);
        }

        return redirect()->to('/settings/jadwal');
    })->middleware('permission:master.view')->name('admin/schedules');
    Route::post('admin/schedules', [AdminOpsApiController::class, 'schedulesSave'])
        ->middleware('permission:master.manage')
        ->name('admin/schedules.save');
    Route::delete('admin/schedules/{id}', [AdminOpsApiController::class, 'schedulesDelete'])
        ->middleware('permission:master.manage')
        ->name('admin/schedules.delete');
    Route::redirect('admin/drivers', 'settings/driver');
    Route::redirect('admin/services', 'settings/tarif-bagasi');
    Route::get('admin/segments', static function (Request $request, AdminOpsApiController $controller) {
        if ($request->expectsJson() || $request->ajax()) {
            return $controller->segmentsIndex($request);
        }

        return redirect()->to('/settings/segments');
    })->middleware('permission:master.view')->name('admin/segments');
    Route::post('admin/segments', [AdminOpsApiController::class, 'segmentsSave'])
        ->middleware('permission:master.manage')
        ->name('admin/segments.save');
    Route::delete('admin/segments/{id}', [AdminOpsApiController::class, 'segmentsDelete'])
        ->middleware('permission:master.manage')
        ->name('admin/segments.delete');
    Route::get('admin/units', static function (Request $request, AdminOpsApiController $controller) {
        if ($request->expectsJson() || $request->ajax()) {
            return $controller->unitsIndex();
        }

        return redirect()->to('/settings/kategori-armada');
    })->middleware('permission:master.view')->name('admin/units');
    Route::post('admin/units', [AdminOpsApiController::class, 'unitsSave'])
        ->middleware('permission:master.manage')
        ->name('admin/units.save');
    Route::delete('admin/units/{id}', [AdminOpsApiController::class, 'unitsDelete'])
        ->middleware('permission:master.manage')
        ->name('admin/units.delete');
    Route::get('admin/armada-categories', [AdminOpsApiController::class, 'armadaCategoriesIndex'])
        ->middleware('permission:armada.view,master.view')
        ->name('admin/armada-categories');
    Route::redirect('admin/armadas', 'settings/armada');
    Route::get('admin/pools', static function (Request $request, AdminOpsApiController $controller) {
        if ($request->expectsJson() || $request->ajax()) {
            return $controller->poolsIndex($request);
        }

        return redirect()->to(route('settings.pools'));
    });
    Route::redirect('admin/admin-ops/pool', 'settings/pool');
    Route::get('admin/admin-ops/{path}', static function (string $path) {
        $normalized = ltrim($path, '/');

        while (str_starts_with($normalized, 'admin-ops/')) {
            $normalized = substr($normalized, strlen('admin-ops/'));
        }

        return redirect()->to('/settings/'.$normalized);
    })->where('path', '.*');
    Route::redirect('admin/users', 'settings/users');
    Route::redirect('admin/reports', 'settings/reports');
    Route::get('admin/reports/summary', [AdminOpsApiController::class, 'reportsSummary'])->middleware('permission:report.view');
    Route::get('admin/reports/bookings-csv', [AdminOpsApiController::class, 'reportsBookingsCsv'])->middleware('permission:report.export');
    Route::get('admin/reports/revenue-csv', [AdminOpsApiController::class, 'reportsRevenueCsv'])->middleware('permission:report.export');
    Route::redirect('admin/flows', 'settings/flows');
    Route::redirect('admin/master', 'settings/master');
    Route::redirect('admin/customer-bagasi', 'settings/customer-bagasi');
    Route::redirect('admin/customer-charter', 'settings/customer-charter');
    Route::redirect('admin/rute-carter', 'settings/rute-carter');
    Route::redirect('admin/logs', 'settings/logs');
    Route::get('admin/activity-logs', [AdminOpsApiController::class, 'activityLogsIndex'])->middleware('permission:logs.view')->name('admin/activity-logs');
    Route::get('settings/customers', AdminOpsController::class)->middleware('permission:customer.view')->defaults('tab', 'customers')->defaults('locked', true)->name('settings.customers');
    Route::get('settings/kategori-armada', AdminOpsController::class)->middleware('permission:master.view')->defaults('tab', 'units')->defaults('locked', true)->name('settings.units');
    Route::get('settings/kategori-armada/layout/{id}', AdminOpsController::class)->middleware('permission:master.manage')->defaults('tab', 'units')->defaults('mode', 'layout')->defaults('locked', true)->name('settings.units.layout');
    Route::get('settings/armada', AdminOpsController::class)->middleware('permission:armada.view')->defaults('tab', 'armadas')->defaults('locked', true)->name('settings.armadas');
    Route::get('settings/armada/view/{id}', AdminOpsController::class)->middleware('permission:armada.view')->defaults('tab', 'armadas')->defaults('mode', 'view')->defaults('locked', true)->name('settings.armadas.view');
    Route::get('settings/pool', AdminOpsController::class)->middleware('permission:pool.manage')->defaults('tab', 'pools')->defaults('locked', true)->name('settings.pools');
    Route::get('settings/users', AdminOpsController::class)->middleware('permission:user.manage')->defaults('tab', 'users')->defaults('locked', true)->name('settings.users');
    Route::get('settings/roles', AdminOpsController::class)->middleware('permission:role.manage')->defaults('tab', 'roles')->defaults('locked', true)->name('settings.roles');
    Route::get('settings/logs', AdminOpsController::class)->middleware('permission:logs.view')->defaults('tab', 'logs')->defaults('locked', true)->name('settings.logs');
    Route::get('settings/reports', AdminOpsController::class)->middleware('permission:report.view')->defaults('tab', 'reports')->defaults('locked', true)->name('settings.reports');

    Route::get('settings/flows', AdminOpsFlowsController::class)->middleware('permission:booking.view,charter.view,luggage.view,report.view')->name('settings.flows');
    Route::get('settings/flows/charters', AdminOpsFlowsController::class)->middleware('permission:charter.view')->defaults('tab', 'charters')->defaults('locked', true)->name('settings.flows.charters');
    Route::get('settings/flows/luggages', AdminOpsFlowsController::class)->middleware('permission:luggage.view')->defaults('tab', 'luggages')->defaults('locked', true)->name('settings.flows.luggages');
    Route::get('settings/flows/assignments', AdminOpsFlowsController::class)->middleware('permission:booking.view')->defaults('tab', 'assignments')->defaults('locked', true)->name('settings.flows.assignments');
    Route::get('settings/flows/export', AdminOpsFlowsController::class)->middleware('permission:report.view')->defaults('tab', 'export')->defaults('locked', true)->name('settings.flows.export');

    Route::get('settings/master', AdminOpsMasterController::class)->middleware('permission:customer.view,master.view')->name('settings.master');
    Route::get('settings/customer-bagasi', AdminOpsMasterController::class)->middleware('permission:customer.view')->defaults('tab', 'customer-bagasi')->defaults('locked', true)->name('settings.master.customer-bagasi');
    Route::get('settings/customer-charter', AdminOpsMasterController::class)->middleware('permission:customer.view')->defaults('tab', 'customer-charter')->defaults('locked', true)->name('settings.master.customer-charter');
    Route::get('settings/rute-carter', AdminOpsMasterController::class)->middleware('permission:master.view')->defaults('tab', 'rute-carter')->defaults('locked', true)->name('settings.master.rute-carter');

    // SaaS Management
    Route::get('platform/saas', AdminOpsSaasController::class)->middleware('permission:platform.manage')->name('platform.saas');
    Route::get('platform/saas/tenants', AdminOpsSaasController::class)->middleware('permission:platform.manage')->defaults('tab', 'tenants')->name('platform.saas.tenants');
    Route::get('platform/saas/subscriptions', AdminOpsSaasController::class)->middleware('permission:platform.manage')->defaults('tab', 'subscriptions')->name('platform.saas.subscriptions');
    Route::get('platform/saas/plans', AdminOpsSaasController::class)->middleware('permission:platform.manage')->defaults('tab', 'plans')->name('platform.saas.plans');
    Route::get('platform/saas/invoices', AdminOpsSaasController::class)->middleware('permission:platform.manage')->defaults('tab', 'billing')->name('platform.saas.invoices');
    Route::get('platform/saas/payment', AdminOpsSaasController::class)->middleware('permission:platform.manage')->defaults('tab', 'payment')->name('platform.saas.payment');

    // Solo Driver mode
    Route::get('solo/dashboard', [SoloDriverController::class, 'dashboard'])->middleware('permission:dashboard.view')->name('solo.dashboard');

    // Subscription & Payment (tenant self-service)
    Route::get('subscription', [SubscriptionPaymentController::class, 'index'])->middleware('subscription.active')->name('subscription.index');
    Route::post('subscription/checkout', [SubscriptionPaymentController::class, 'checkout'])->middleware('subscription.active')->name('subscription.checkout');

    Route::prefix('api/bookings')->middleware('superadmin.tenant-context')->name('api.bookings.')->group(function () {
        Route::get('export', [BookingController::class, 'export'])->middleware('permission:booking.view')->middleware('permission:report.export')->name('export');
        Route::get('filter-suggestions', [BookingController::class, 'filterSuggestions'])->middleware('permission:booking.view')->name('filter-suggestions');
        Route::get('groups/{groupKey}', [BookingController::class, 'groupDetails'])->middleware('permission:booking.view')->where('groupKey', '[a-f0-9]{32}')->name('groups.show');
        Route::get('routes-by-date', [BookingApiController::class, 'routesByDate'])->middleware('permission:booking.view')->name('routes-by-date');
        Route::get('schedules', [BookingApiController::class, 'schedules'])->middleware('permission:booking.view')->name('schedules');
        Route::get('seats-detail', [BookingApiController::class, 'bookedSeatsDetail'])->middleware('permission:booking.view')->name('seats-detail');
        Route::get('edit-seat-options', [BookingApiController::class, 'editSeatOptions'])->middleware('permission:booking.view')->name('edit-seat-options');
        Route::get('departure-riturs', [BookingApiController::class, 'departureRiturs'])->middleware('permission:booking.view')->name('departure-riturs');
        Route::post('empty-departure', [BookingApiController::class, 'emptyDeparture'])->middleware('permission:booking.create')->name('empty-departure');
        Route::post('cancel-departure', [BookingApiController::class, 'cancelDeparture'])->middleware('permission:booking.delete')->name('cancel-departure');
        Route::post('depart-departure', [BookingApiController::class, 'departDeparture'])->middleware('permission:booking.update')->name('depart-departure');
        Route::post('arrive-departure', [BookingApiController::class, 'arriveDeparture'])->middleware('permission:booking.update')->name('arrive-departure');
        Route::post('close-manifest', [BookingApiController::class, 'closeManifest'])->middleware('permission:booking.update')->name('close-manifest');
        Route::post('bulk-payment', [BookingApiController::class, 'bulkUpdatePayments'])->middleware('permission:booking.update')->name('bulk-payment');
        Route::post('departure-riturs/map', [BookingApiController::class, 'mapDepartureRitur'])->middleware('permission:booking.update')->name('departure-riturs.map');
        Route::post('departure-riturs/unmap', [BookingApiController::class, 'unmapDepartureRitur'])->middleware('permission:booking.update')->name('departure-riturs.unmap');
        Route::post('submit', [BookingApiController::class, 'submit'])->middleware('permission:booking.create')->name('submit');
        Route::post('update', [BookingApiController::class, 'update'])->middleware('permission:booking.update')->name('update');
        Route::post('cancel', [BookingApiController::class, 'cancel'])->middleware('permission:booking.delete')->name('cancel');
    });

    Route::prefix('api/master')->name('api.master.')->group(function () {
        Route::get('charter-routes', [OperationsApiController::class, 'charterRoutes'])->middleware('permission:charter.view,master.view')->name('charter-routes');
        Route::get('segments', [OperationsApiController::class, 'segments'])->middleware('permission:booking.view,master.view')->name('segments');
        Route::get('segment-price', [OperationsApiController::class, 'segmentPrice'])->middleware('permission:booking.view,master.view')->name('segment-price');
        Route::get('units', [OperationsApiController::class, 'units'])->middleware('permission:booking.view,charter.view,master.view,armada.view')->name('units');
        Route::get('armadas', [OperationsApiController::class, 'armadas'])->middleware('permission:charter.view,armada.view,master.view')->name('armadas');
        Route::get('drivers', [OperationsApiController::class, 'drivers'])->middleware('permission:charter.view,driver.view')->name('drivers');
        Route::get('luggage-services', [OperationsApiController::class, 'luggageServices'])->middleware('permission:luggage.view,master.view')->name('luggage-services');
        Route::get('luggage-options', [OperationsApiController::class, 'luggageOptions'])->middleware('permission:luggage.view,luggage.create')->name('luggage-options');
        Route::get('customers/search', [OperationsApiController::class, 'searchCustomers'])->middleware('permission:customer.view,booking.view,charter.view,luggage.view')->name('customers.search');
    });

    Route::prefix('api/ops')->name('api.ops.')->group(function () {
        Route::post('charters', [OperationsApiController::class, 'submitCharter'])->middleware('permission:charter.create')->name('charters.submit');
        Route::post('luggages', [OperationsApiController::class, 'submitLuggage'])->middleware('permission:luggage.create')->name('luggages.submit');
        Route::post('luggages/raw', [OperationsApiController::class, 'submitLuggage'])->middleware('permission:luggage.create')->name('luggages.submit-raw');
    });

    Route::prefix('api/admin')->name('api.admin.')->middleware(RedirectBrowserApiRequests::class)->group(function () {
        Route::get('public-booking-requests/count', [AdminPublicBookingApiController::class, 'pendingCount'])->middleware('permission:booking.view')->name('public-booking-requests.count');
        Route::get('public-booking-requests', [AdminPublicBookingApiController::class, 'index'])->middleware('permission:booking.view')->name('public-booking-requests.index');
        Route::post('public-booking-requests/{id}/approve', [AdminPublicBookingApiController::class, 'approve'])->middleware('permission:booking.create')->name('public-booking-requests.approve');
        Route::post('public-booking-requests/{id}/reject', [AdminPublicBookingApiController::class, 'reject'])->middleware('permission:booking.create')->name('public-booking-requests.reject');
        Route::get('public-booking-settings', [PublicBookingAdminController::class, 'settingsData'])->middleware('permission:booking.public.manage')->name('public-booking-settings.index');
        Route::post('public-booking-settings', [PublicBookingAdminController::class, 'updateSettings'])->middleware('permission:booking.public.manage')->name('public-booking-settings.update');
        Route::post('public-booking-settings/logo', [PublicBookingAdminController::class, 'uploadLogo'])->middleware('permission:booking.public.manage')->name('public-booking-settings.logo');
        Route::post('payments/bulk', [PaymentController::class, 'bulkUpdate'])->middleware('permission:payment.update,booking.update,charter.update,luggage.update')->name('payments.bulk');
        Route::post('payments/{source}/{id}', [PaymentController::class, 'update'])->middleware('permission:payment.update,booking.update,charter.update,luggage.update')->name('payments.update');

        Route::get('routes', [AdminOpsApiController::class, 'routesIndex'])->middleware('permission:master.view')->name('routes.index');
        Route::post('routes', [AdminOpsApiController::class, 'routesSave'])->middleware('permission:master.manage')->name('routes.save');
        Route::delete('routes/{id}', [AdminOpsApiController::class, 'routesDelete'])->middleware('permission:master.manage')->name('routes.delete');

        Route::get('schedules', [AdminOpsApiController::class, 'schedulesIndex'])->middleware('permission:master.view')->name('schedules.index');
        Route::post('schedules/{id}/closures', [AdminOpsApiController::class, 'scheduleClosure'])->whereNumber('id')->middleware('permission:master.manage')->name('schedules.closures');
        Route::post('schedules', [AdminOpsApiController::class, 'schedulesSave'])->middleware('permission:master.manage')->name('schedules.save');
        Route::delete('schedules/{id}', [AdminOpsApiController::class, 'schedulesDelete'])->middleware('permission:master.manage')->name('schedules.delete');

        Route::get('drivers', [AdminOpsApiController::class, 'driversIndex'])->middleware('permission:driver.view')->name('drivers.index');
        Route::post('drivers', [AdminOpsApiController::class, 'driversSave'])->middleware('permission:driver.manage')->name('drivers.save');
        Route::delete('drivers/{id}', [AdminOpsApiController::class, 'driversDelete'])->middleware('permission:driver.manage')->name('drivers.delete');

        Route::get('luggage-services', [AdminOpsApiController::class, 'luggageServicesIndex'])->middleware('permission:master.view')->name('luggage-services.index');
        Route::post('luggage-services', [AdminOpsApiController::class, 'luggageServicesSave'])->middleware('permission:luggage.category.manage')->name('luggage-services.save');
        Route::delete('luggage-services/{id}', [AdminOpsApiController::class, 'luggageServicesDelete'])->middleware('permission:luggage.category.manage')->name('luggage-services.delete');
        Route::get('luggage-rates', [AdminOpsApiController::class, 'luggageRatesIndex'])->middleware('permission:luggage.tariff.manage')->name('luggage-rates.index');
        Route::put('luggage-rates/{segmentId}', [AdminOpsApiController::class, 'luggageRatesSave'])->middleware('permission:luggage.tariff.manage')->name('luggage-rates.save');

        Route::get('segments', [AdminOpsApiController::class, 'segmentsIndex'])->middleware('permission:master.view')->name('segments.index');
        Route::post('segments', [AdminOpsApiController::class, 'segmentsSave'])->middleware('permission:master.manage')->name('segments.save');
        Route::post('segments/{id}/public-visibility', [AdminOpsApiController::class, 'segmentsPublicBookingVisibility'])->middleware('permission:master.manage')->name('segments.public-visibility');
        Route::delete('segments/{id}', [AdminOpsApiController::class, 'segmentsDelete'])->middleware('permission:master.manage')->name('segments.delete');

        Route::get('customers/template', [AdminOpsApiController::class, 'customersTemplate'])->middleware('permission:customer.import')->name('customers.template');
        Route::post('customers/import', [AdminOpsApiController::class, 'customersImport'])->middleware('permission:customer.import')->name('customers.import');
        Route::get('customers', [AdminOpsApiController::class, 'customersIndex'])->middleware('permission:customer.view')->name('customers.index');
        Route::get('customers/{id}/history', [AdminOpsApiController::class, 'customerHistory'])->middleware('permission:customer.view')->name('customers.history');
        Route::post('customers', [AdminOpsApiController::class, 'customersSave'])->middleware('permission:customer.create,customer.update')->name('customers.save');
        Route::delete('customers/{id}', [AdminOpsApiController::class, 'customersDelete'])->middleware('permission:customer.delete')->name('customers.delete');

        Route::get('activity-logs', [AdminOpsApiController::class, 'activityLogsIndex'])->middleware('permission:logs.view')->name('activity-logs.index');
        Route::get('armadas/export', [AdminOpsApiController::class, 'armadasExport'])->middleware('permission:report.export')->name('armadas.export');
        Route::get('drivers/export', [AdminOpsApiController::class, 'driversExport'])->middleware('permission:report.export')->name('drivers.export');
        Route::get('drivers/{id}', [AdminOpsApiController::class, 'driversShow'])->middleware('permission:driver.view')->name('drivers.show');
        Route::get('reports/summary', [AdminOpsApiController::class, 'reportsSummary'])->middleware('permission:report.view')->name('reports.summary');
        Route::get('reports/bookings-csv', [AdminOpsApiController::class, 'reportsBookingsCsv'])->middleware('permission:report.export')->name('reports.bookings-csv');
        Route::get('reports/revenue-csv', [AdminOpsApiController::class, 'reportsRevenueCsv'])->middleware('permission:report.export')->name('reports.revenue-csv');

        Route::get('charters', [AdminOpsApiController::class, 'chartersIndex'])->middleware('permission:charter.view')->name('charters.index');
        Route::get('charters/{id}', [AdminOpsApiController::class, 'chartersShow'])->middleware('permission:charter.view')->name('charters.show');
        Route::post('charters', [AdminOpsApiController::class, 'chartersSave'])->middleware('permission:charter.create,charter.update')->name('charters.save');
        Route::post('charters/bulk-delete', [AdminOpsApiController::class, 'chartersBulkDelete'])->middleware('permission:charter.delete')->name('charters.bulk-delete');
        Route::post('charters/{id}/mark-bop-done', [AdminOpsApiController::class, 'chartersMarkBopDone'])->middleware('permission:charter.update,payment.update')->name('charters.mark-bop-done');
        Route::post('charters/{id}/mark-paid', [AdminOpsApiController::class, 'chartersMarkPaid'])->middleware('permission:charter.update,payment.update')->name('charters.mark-paid');
        Route::post('charters/{id}/mark-done', [AdminOpsApiController::class, 'chartersMarkDone'])->middleware('permission:charter.update')->name('charters.mark-done');
        Route::delete('charters/{id}', [AdminOpsApiController::class, 'chartersDelete'])->middleware('permission:charter.delete')->name('charters.delete');

        Route::get('luggages', [AdminOpsApiController::class, 'luggagesIndex'])->middleware('permission:luggage.view')->name('luggages.index');
        Route::post('luggages', [AdminOpsApiController::class, 'luggagesSave'])->middleware('permission:luggage.create,luggage.update')->name('luggages.save');
        Route::post('luggages/raw', [AdminOpsApiController::class, 'luggagesSave'])->middleware('permission:luggage.create,luggage.update')->name('luggages.save-raw');
        Route::post('luggages/bulk-delete', [AdminOpsApiController::class, 'luggagesBulkDelete'])->middleware('permission:luggage.delete')->name('luggages.bulk-delete');
        Route::post('luggages/bulk-status', [AdminOpsApiController::class, 'luggagesBulkStatus'])->middleware('permission:luggage.update')->name('luggages.bulk-status');
        Route::post('luggages/{id}/mark-paid', [AdminOpsApiController::class, 'luggagesMarkPaid'])->middleware('permission:luggage.update,payment.update')->name('luggages.mark-paid');
        Route::post('luggages/{id}/mark-active', [AdminOpsApiController::class, 'luggagesMarkActive'])->middleware('permission:luggage.update')->name('luggages.mark-active');
        Route::post('luggages/{id}/mark-done', [AdminOpsApiController::class, 'luggagesMarkDone'])->middleware('permission:luggage.update')->name('luggages.mark-done');
        Route::post('luggages/{id}/mark-canceled', [AdminOpsApiController::class, 'luggagesMarkCanceled'])->middleware('permission:luggage.update')->name('luggages.mark-canceled');
        Route::get('luggages/{id}/tracking', [AdminOpsApiController::class, 'luggagesTracking'])->middleware('permission:luggage.view,luggage.tracking')->name('luggages.tracking');
        Route::post('luggages/{id}/tracking', [AdminOpsApiController::class, 'luggagesTrackingAdd'])->middleware('permission:luggage.tracking')->name('luggages.tracking.add');
        Route::get('luggages/{id}/incidents', [AdminOpsApiController::class, 'luggageIncidentsIndex'])->middleware('permission:luggage.view,luggage.incident')->name('luggages.incidents.index');
        Route::post('luggages/{id}/incidents', [AdminOpsApiController::class, 'luggageIncidentStore'])->middleware('permission:luggage.incident')->name('luggages.incidents.store');
        Route::patch('luggages/incidents/{incidentId}', [AdminOpsApiController::class, 'luggageIncidentUpdate'])->middleware('permission:luggage.incident')->name('luggages.incidents.update');
        Route::post('luggages/incidents/{incidentId}/claim', [AdminOpsApiController::class, 'luggageIncidentClaim'])->middleware('permission:luggage.claim')->name('luggages.incidents.claim');
        Route::delete('luggages/{id}', [AdminOpsApiController::class, 'luggagesDelete'])->middleware('permission:luggage.delete')->name('luggages.delete');

        Route::get('assignments', [AdminOpsApiController::class, 'assignmentsIndex'])->middleware('permission:booking.view')->name('assignments.index');
        Route::post('assignments/conflicts', [AdminOpsApiController::class, 'assignmentsConflicts'])->middleware('permission:booking.update')->name('assignments.conflicts');
        Route::post('assignments', [AdminOpsApiController::class, 'assignmentsSave'])->middleware('permission:booking.update')->name('assignments.save');
        Route::post('assignments/bulk-delete', [AdminOpsApiController::class, 'assignmentsBulkDelete'])->middleware('permission:booking.delete')->name('assignments.bulk-delete');
        Route::delete('assignments/{id}', [AdminOpsApiController::class, 'assignmentsDelete'])->middleware('permission:booking.delete')->name('assignments.delete');

        Route::get('customer-bagasi', [AdminOpsApiController::class, 'customerBagasiIndex'])->middleware('permission:customer.view')->name('customer-bagasi.index');
        Route::post('customer-bagasi', [AdminOpsApiController::class, 'customerBagasiSave'])->middleware('permission:customer.create,customer.update')->name('customer-bagasi.save');
        Route::delete('customer-bagasi/{id}', [AdminOpsApiController::class, 'customerBagasiDelete'])->middleware('permission:customer.delete')->name('customer-bagasi.delete');

        Route::get('customer-charter', [AdminOpsApiController::class, 'customerCharterIndex'])->middleware('permission:customer.view')->name('customer-charter.index');
        Route::post('customer-charter', [AdminOpsApiController::class, 'customerCharterSave'])->middleware('permission:customer.create,customer.update')->name('customer-charter.save');
        Route::delete('customer-charter/{id}', [AdminOpsApiController::class, 'customerCharterDelete'])->middleware('permission:customer.delete')->name('customer-charter.delete');

        Route::get('charter-routes', [AdminOpsApiController::class, 'charterRoutesMasterIndex'])->middleware('permission:master.view')->name('charter-routes.index');
        Route::post('charter-routes', [AdminOpsApiController::class, 'charterRoutesMasterSave'])->middleware('permission:master.manage')->name('charter-routes.save');
        Route::delete('charter-routes/{id}', [AdminOpsApiController::class, 'charterRoutesMasterDelete'])->middleware('permission:master.manage')->name('charter-routes.delete');

        Route::get('units', [AdminOpsApiController::class, 'unitsIndex'])->middleware('permission:master.view')->name('units.index');
        Route::post('units', [AdminOpsApiController::class, 'unitsSave'])->middleware('permission:master.manage')->name('units.save');
        Route::delete('units/{id}', [AdminOpsApiController::class, 'unitsDelete'])->middleware('permission:master.manage')->name('units.delete');

        Route::get('armada-categories', [AdminOpsApiController::class, 'armadaCategoriesIndex'])->middleware('permission:armada.view,master.view')->name('armada-categories.index');
        Route::get('armadas', [AdminOpsApiController::class, 'armadasIndex'])->middleware('permission:armada.view')->name('armadas.index');
        Route::get('armadas/{id}', [AdminOpsApiController::class, 'armadasShow'])->middleware('permission:armada.view')->name('armadas.show');
        Route::post('armadas', [AdminOpsApiController::class, 'armadasSave'])->middleware('permission:armada.manage')->name('armadas.save');
        Route::delete('armadas/{id}', [AdminOpsApiController::class, 'armadasDelete'])->middleware('permission:armada.manage')->name('armadas.delete');

        Route::get('pools/options', [AdminOpsApiController::class, 'poolOptionsIndex'])->middleware('permission:pool.manage,user.manage,report.view,charter.view,luggage.view')->name('pools.options');
        Route::get('pools', [AdminOpsApiController::class, 'poolsIndex'])->middleware('permission:pool.manage,user.manage,report.view,charter.view,luggage.view')->name('pools.index');
        Route::get('pools/export', [AdminOpsApiController::class, 'poolsExport'])->middleware('permission:report.export')->name('pools.export');
        Route::post('pools', [AdminOpsApiController::class, 'poolsSave'])->middleware('permission:pool.manage')->name('pools.save');
        Route::delete('pools/{id}', [AdminOpsApiController::class, 'poolsDelete'])->middleware('permission:pool.manage')->name('pools.delete');
        Route::post('tenant/switch', [AdminOpsApiController::class, 'tenantSwitch'])->middleware('permission:platform.manage')->name('tenant.switch');
        Route::post('pool/switch', [AdminOpsApiController::class, 'poolSwitch'])->name('pool.switch');

        Route::get('users', [AdminOpsApiController::class, 'usersIndex'])->middleware('permission:user.manage')->name('users.index');
        Route::post('users', [AdminOpsApiController::class, 'usersSave'])->middleware('permission:user.manage')->name('users.save');
        Route::get('users/invitations', [AdminOpsApiController::class, 'userInvitationsIndex'])->middleware('permission:user.manage')->name('users.invitations.index');
        Route::post('users/invitations', [AdminOpsApiController::class, 'userInvitationsSave'])->middleware('permission:user.manage')->name('users.invitations.save');
        Route::post('users/invitations/{id}/resend', [AdminOpsApiController::class, 'userInvitationsResend'])->middleware('permission:user.manage')->name('users.invitations.resend');
        Route::delete('users/invitations/{id}', [AdminOpsApiController::class, 'userInvitationsDelete'])->middleware('permission:user.manage')->name('users.invitations.delete');
        Route::post('users/{id}/verify', [AdminOpsApiController::class, 'usersVerify'])->middleware('permission:user.manage')->name('users.verify');
        Route::post('users/{id}/unverify', [AdminOpsApiController::class, 'usersUnverify'])->middleware('permission:user.manage')->name('users.unverify');
        Route::post('users/{id}/send-verification', [AdminOpsApiController::class, 'usersSendVerification'])->middleware('permission:user.manage')->name('users.send-verification');
        Route::delete('users/{id}', [AdminOpsApiController::class, 'usersDelete'])->middleware('permission:user.manage')->name('users.delete');

        Route::get('roles', [AdminOpsApiController::class, 'rolesIndex'])->middleware('permission:role.manage')->name('roles.index');
        Route::post('roles', [AdminOpsApiController::class, 'rolesSave'])->middleware('permission:role.manage')->name('roles.save');
        Route::delete('roles/{id}', [AdminOpsApiController::class, 'rolesDelete'])->middleware('permission:role.manage')->name('roles.delete');

        // SaaS Management API
        Route::get('tenants', [AdminOpsApiController::class, 'tenantsIndex'])->middleware('permission:platform.manage')->name('tenants.index');
        Route::post('tenants', [AdminOpsApiController::class, 'tenantsSave'])->middleware('permission:platform.manage')->name('tenants.save');
        Route::get('tenants/{id}/deletion-preview', [AdminOpsApiController::class, 'tenantsDeletionPreview'])->middleware('permission:platform.manage')->name('tenants.deletion-preview');
        Route::post('tenants/{id}/archive', [AdminOpsApiController::class, 'tenantsArchive'])->middleware('permission:platform.manage')->name('tenants.archive');
        Route::post('tenants/{id}/purge', [AdminOpsApiController::class, 'tenantsPurge'])->middleware('permission:platform.manage')->name('tenants.purge');
        Route::delete('tenants/{id}', [AdminOpsApiController::class, 'tenantsDelete'])->middleware('permission:platform.manage')->name('tenants.delete');
        Route::get('tenant-deletions/{jobId}', [AdminOpsApiController::class, 'tenantDeletionStatus'])->middleware('permission:platform.manage')->name('tenant-deletions.status');
        Route::post('tenant-deletions/{jobId}/retry', [AdminOpsApiController::class, 'tenantDeletionRetry'])->middleware('permission:platform.manage')->name('tenant-deletions.retry');
        Route::get('subscriptions', [AdminOpsApiController::class, 'subscriptionsIndex'])->middleware('permission:platform.manage')->name('subscriptions.index');
        Route::post('subscriptions', [AdminOpsApiController::class, 'subscriptionsSave'])->middleware('permission:platform.manage')->name('subscriptions.save');
        Route::get('plans', [AdminOpsApiController::class, 'plansIndex'])->middleware('permission:platform.manage')->name('plans.index');
        Route::post('plans', [AdminOpsApiController::class, 'plansSave'])->middleware('permission:platform.manage')->name('plans.save');
        Route::get('invoices', [AdminOpsApiController::class, 'invoicesIndex'])->middleware('permission:platform.manage')->name('invoices.index');
        Route::post('invoices/{id}/mark-paid', [AdminOpsApiController::class, 'invoicesMarkPaid'])->middleware('permission:platform.manage')->name('invoices.mark-paid');

        // Payment settings
        Route::get('payment-settings', [AdminOpsApiController::class, 'paymentSettingsGet'])->middleware('permission:platform.manage')->name('payment-settings.get');
        Route::post('payment-settings', [AdminOpsApiController::class, 'paymentSettingsSave'])->middleware('permission:platform.manage')->name('payment-settings.save');
    });

    Route::prefix('admin')->name('admin/')->group(function () {
        Route::post('tenant/switch', [AdminOpsApiController::class, 'tenantSwitch'])
            ->middleware('permission:platform.manage')
            ->name('tenant/switch');
        Route::post('pool/switch', [AdminOpsApiController::class, 'poolSwitch'])
            ->name('pool/switch');
    });
});

require __DIR__.'/settings.php';
