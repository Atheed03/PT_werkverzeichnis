<script>
	import { t } from '#lib/i18n/index.js';
	import { enhance } from '$app/forms';
	import AuthKarte from '#lib/components/AuthKarte.svelte';
	import Feld from '#lib/components/Feld.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { PASSWORT_MIN } from '#lib/validierung.js';

	/** @type {import('./$types').PageProps} */
	let { form } = $props();
	let sendet = $state(false);
	/** @type {Record<string,string>} */
	const fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head><title>{t('app.titel', { seite: t('registrieren.seite') })}</title></svelte:head>

<AuthKarte titel={t('registrieren.titel')} untertitel={t('registrieren.untertitel')}>
	<form
		method="POST"
		novalidate
		use:enhance={() => {
			sendet = true;
			return async ({ update }) => {
				await update({ reset: false });
				sendet = false;
			};
		}}
	>
		{#if form?.meldung}<Meldung art="fehler">{t(form.meldung)}</Meldung>{/if}
		<Feld
			label={t('konto.name')}
			name="name"
			value={form?.name ?? ''}
			fehler={fehler.name}
			autocomplete="name"
		/>
		<Feld
			label={t('konto.email')}
			name="email"
			type="email"
			value={form?.email ?? ''}
			fehler={fehler.email}
			autocomplete="email"
		/>
		<Feld
			label={t('konto.passwort')}
			name="passwort"
			type="password"
			fehler={fehler.passwort}
			hinweis={t('konto.passwort_hinweis', { passwortMin: PASSWORT_MIN })}
			autocomplete="new-password"
		/>
		<button class="btn btn-primaer" disabled={sendet}>
			{t(sendet ? 'registrieren.laeuft' : 'registrieren.titel')}
		</button>
	</form>
	{#snippet fuss()}
		{t('registrieren.schon_konto')} <a href="/login">{t('login.anmelden')}</a>
	{/snippet}
</AuthKarte>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
</style>
