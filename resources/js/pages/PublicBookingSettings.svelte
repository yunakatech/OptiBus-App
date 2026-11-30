<script module lang="ts">
    export const layout = {
        breadcrumbs: [
            { title: 'Booking Online', href: '/settings/booking-online' },
        ],
    };
</script>

<script lang="ts">
    import {
        Check,
        Copy,
        ExternalLink,
        Image,
        MessageCircle,
        Upload,
    } from 'lucide-svelte';
    import { onMount } from 'svelte';
    import AppHead from '@/components/AppHead.svelte';
    import { copyText, externalLink } from '@/lib/webview';

    type Settings = {
        tenant: {
            name: string;
            slug: string;
            phone: string;
            whatsapp: string;
            logo_url: string | null;
            status: string;
        } | null;
        enabled: boolean;
        entitled: boolean;
        url: string | null;
    };
    let { settings: initialSettings }: { settings: Settings } = $props();
    let settings = $state<Settings>({
        tenant: null,
        enabled: false,
        entitled: false,
        url: null,
    });
    let saving = $state(false);
    let copied = $state(false);
    let message = $state('');
    let error = $state('');
    let logoInput = $state<HTMLInputElement | null>(null);
    let logoFile = $state<File | null>(null);
    let logoFileName = $state('');
    let uploadingLogo = $state(false);

    async function readPayload(response: Response, fallback: string) {
        const payload = await response.json().catch(() => null);

        if (!response.ok || !payload?.success) {
            throw new Error(
                typeof payload?.error === 'string' ? payload.error : fallback,
            );
        }

        return payload;
    }

    onMount(() => {
        settings = initialSettings;
    });

    function csrfToken(): string {
        const token =
            document.cookie
                .split('; ')
                .find((row) => row.startsWith('XSRF-TOKEN='))
                ?.split('=')[1] ?? '';

        return decodeURIComponent(token);
    }

    async function toggle() {
        saving = true;
        message = '';
        error = '';

        try {
            const response = await fetch('/api/admin/public-booking-settings', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-XSRF-TOKEN': csrfToken(),
                },
                body: JSON.stringify({
                    enabled: !settings.enabled,
                    whatsapp: settings.tenant?.whatsapp ?? '',
                }),
            });
            const payload = await readPayload(
                response,
                'Pengaturan gagal disimpan.',
            );

            settings = payload.settings;
            message = settings.enabled
                ? 'Booking online aktif.'
                : 'Booking online dinonaktifkan.';
        } catch (cause) {
            error =
                cause instanceof Error
                    ? cause.message
                    : 'Pengaturan gagal disimpan.';
        } finally {
            saving = false;
        }
    }

    async function saveWhatsapp() {
        if (!settings.tenant || saving) {
            return;
        }

        saving = true;
        message = '';
        error = '';

        try {
            const response = await fetch('/api/admin/public-booking-settings', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'X-XSRF-TOKEN': csrfToken(),
                },
                body: JSON.stringify({
                    enabled: settings.enabled,
                    whatsapp: settings.tenant.whatsapp,
                }),
            });
            const payload = await readPayload(
                response,
                'Pengaturan gagal disimpan.',
            );

            settings = payload.settings;
            message = 'Nomor WhatsApp booking berhasil disimpan.';
        } catch (cause) {
            error =
                cause instanceof Error
                    ? cause.message
                    : 'Pengaturan gagal disimpan.';
        } finally {
            saving = false;
        }
    }

    async function copyUrl() {
        if (!settings.url) {
            return;
        }

        copied = await copyText(settings.url);

        if (copied) {
            setTimeout(() => (copied = false), 1800);
        }
    }

    function selectLogo(event: Event) {
        const input = event.currentTarget as HTMLInputElement;
        const file = input.files?.[0] ?? null;

        if (!file) {
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            error = 'Ukuran logo maksimal 2 MB.';
            logoFile = null;
            logoFileName = '';
            input.value = '';

            return;
        }

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            error = 'Format logo harus JPG, PNG, atau WebP.';
            logoFile = null;
            logoFileName = '';
            input.value = '';

            return;
        }

        error = '';
        logoFile = file;
        logoFileName = file.name;
    }

    async function uploadLogo() {
        if (!logoFile || uploadingLogo) {
            return;
        }

        uploadingLogo = true;
        message = '';
        error = '';

        try {
            const body = new FormData();
            body.append('logo', logoFile);

            const response = await fetch(
                '/api/admin/public-booking-settings/logo',
                {
                    method: 'POST',
                    headers: {
                        Accept: 'application/json',
                        'X-XSRF-TOKEN': csrfToken(),
                    },
                    body,
                },
            );
            const payload = await response.json();

            if (!response.ok || !payload.success) {
                throw new Error(payload.error ?? 'Logo gagal diunggah.');
            }

            settings = payload.settings;
            logoFile = null;
            logoFileName = '';

            if (logoInput) {
                logoInput.value = '';
            }

            message = 'Logo booking berhasil diperbarui.';
        } catch (cause) {
            error =
                cause instanceof Error ? cause.message : 'Logo gagal diunggah.';
        } finally {
            uploadingLogo = false;
        }
    }
</script>

<AppHead title="Booking Online" />
<div class:mobile-page={true} class="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
    <div>
        <p
            class="text-xs font-bold uppercase tracking-[0.18em] text-emerald-600"
        >
            Kanal penjualan
        </p>
        <h1 class="mt-1 text-2xl font-black tracking-tight">Booking Online</h1>
        <p class="mt-1 text-sm text-muted-foreground">
            Bagikan halaman booking yang ringan dan nyaman untuk pelanggan
            mobile.
        </p>
    </div>
    {#if message}<div
            class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
        >
            {message}
        </div>{/if}
    {#if error}<div
            class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
        >
            {error}
        </div>{/if}
    {#if !settings.entitled}
        <section
            class="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900"
        >
            <p class="font-black">Fitur belum tersedia</p>
            <p class="mt-1">
                Aktifkan entitlement Halaman Booking Online pada paket tenant
                ini untuk menggunakan URL publik.
            </p>
        </section>
    {:else if settings.tenant}
        <section
            class="overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
            <div
                class="border-b border-emerald-900/30 bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-950 p-6 text-white dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950"
            >
                <div class="flex items-center justify-between gap-4">
                    <div>
                        <p class="text-sm text-emerald-300">
                            {settings.tenant.name}
                        </p>
                        <h2 class="mt-1 text-2xl font-black text-white">
                            Terima booking dari publik
                        </h2>
                    </div>
                    <MessageCircle class="h-9 w-9 text-emerald-300" />
                </div>
                <p
                    class="mt-3 max-w-xl text-sm leading-6 text-slate-200 dark:text-slate-300"
                >
                    Pelanggan memilih kursi dan mengirim request. Admin pool
                    tetap menyetujui sebelum booking resmi dibuat.
                </p>
            </div>
            <div class="grid gap-4 p-4 sm:p-6 lg:grid-cols-2 lg:items-start">
                <div
                    class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/70"
                >
                    <div class="flex items-start gap-3">
                        <div
                            class="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
                        >
                            {#if settings.tenant.logo_url}
                                <img
                                    src={settings.tenant.logo_url}
                                    alt={`Logo ${settings.tenant.name}`}
                                    class="h-full w-full object-contain p-2"
                                />
                            {:else}
                                <Image class="h-7 w-7 text-slate-400" />
                            {/if}
                        </div>
                        <div class="min-w-0 flex-1">
                            <p class="font-black">Logo halaman booking</p>
                            <p
                                class="mt-1 text-xs leading-5 text-muted-foreground"
                            >
                                Logo akan menggantikan nama tenant pada halaman
                                publik.
                            </p>
                        </div>
                    </div>
                    <input
                        id="booking-logo"
                        bind:this={logoInput}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onchange={selectLogo}
                        class="sr-only"
                    />
                    <div
                        class="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center"
                    >
                        <button
                            type="button"
                            onclick={() => logoInput?.click()}
                            class="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                        >
                            <Upload class="h-4 w-4" />
                            {settings.tenant.logo_url
                                ? 'Ganti logo'
                                : 'Pilih logo'}
                        </button>
                        {#if logoFileName}
                            <span
                                class="truncate text-xs font-semibold text-slate-600 dark:text-slate-300"
                            >
                                {logoFileName}
                            </span>
                        {/if}
                        <button
                            type="button"
                            onclick={uploadLogo}
                            disabled={!logoFile || uploadingLogo}
                            class="flex h-11 items-center justify-center rounded-xl bg-emerald-700 px-4 text-sm font-black text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto"
                        >
                            {uploadingLogo ? 'Mengunggah...' : 'Simpan logo'}
                        </button>
                    </div>
                    <p
                        class="mt-2 text-xs font-semibold text-slate-600 dark:text-slate-300"
                    >
                        JPG, PNG, atau WebP · maksimal 2 MB.
                    </p>
                </div>
                <div
                    class="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800/40"
                >
                    <div>
                        <p class="font-black">Status halaman</p>
                        <p class="text-sm text-muted-foreground">
                            {settings.enabled
                                ? 'Pelanggan dapat mengakses URL booking.'
                                : 'URL publik sedang ditutup.'}
                        </p>
                    </div>
                    <button
                        type="button"
                        onclick={toggle}
                        disabled={saving}
                        aria-label="Aktifkan atau nonaktifkan booking online"
                        role="switch"
                        aria-checked={settings.enabled}
                        class:!bg-emerald-700={settings.enabled}
                        class="relative h-8 w-14 rounded-full bg-slate-300 transition disabled:opacity-50"
                        ><span
                            class:translate-x-6={settings.enabled}
                            class="absolute left-1 top-1 h-6 w-6 rounded-full bg-white shadow transition"
                        ></span></button
                    >
                </div>
                <div
                    class="rounded-2xl border border-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800/40"
                >
                    <label
                        for="booking-whatsapp"
                        class="mb-2 block text-sm font-black"
                        >Nomor WhatsApp penerima booking</label
                    >
                    <div class="flex flex-col gap-2 sm:flex-row">
                        <input
                            id="booking-whatsapp"
                            type="tel"
                            bind:value={settings.tenant.whatsapp}
                            placeholder="08xxxxxxxxxx"
                            class="h-11 min-w-0 flex-1 rounded-xl border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                        />
                        <button
                            type="button"
                            onclick={saveWhatsapp}
                            disabled={saving}
                            class="flex h-11 items-center justify-center rounded-xl bg-emerald-700 px-4 text-sm font-black text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {saving ? 'Menyimpan...' : 'Simpan nomor'}
                        </button>
                    </div>
                    <p class="mt-2 text-xs text-muted-foreground">
                        Nomor ini menerima detail request dari pelanggan publik.
                        Kosongkan untuk menyembunyikan tombol WhatsApp.
                    </p>
                </div>
                <div class="rounded-2xl border border-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800/40 lg:col-span-2">
                    <label
                        for="booking-url"
                        class="mb-2 block text-sm font-black"
                        >URL booking tenant</label
                    >
                    <div class="flex flex-col gap-2 sm:flex-row">
                        <input
                            id="booking-url"
                            readonly
                            value={settings.url ?? '-'}
                            class="h-11 min-w-0 flex-1 rounded-xl border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                        />
                        <div class="flex gap-2">
                            <button
                                type="button"
                                onclick={copyUrl}
                                disabled={!settings.url}
                                class="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-bold text-slate-700 sm:flex-none dark:border-slate-600 dark:text-slate-200"
                                >{#if copied}<Check
                                        class="h-4 w-4 text-emerald-600"
                                    /> Tersalin{:else}<Copy class="h-4 w-4" /> Salin{/if}</button
                            >{#if settings.enabled && settings.url}<a
                                    use:externalLink
                                    href={settings.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    class="flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white"
                                    ><ExternalLink class="h-4 w-4" /> Buka</a
                                >{/if}
                        </div>
                    </div>
                    <p class="mt-2 text-xs text-muted-foreground">
                        URL memakai slug tenant dan dapat dibagikan melalui
                        WhatsApp, bio, atau website.
                    </p>
                </div>
            </div>
        </section>
    {/if}
</div>
