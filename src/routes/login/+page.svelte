<script>
	import { t } from '#lib/i18n/index.js';
	import { enhance } from '$app/forms';
	import AuthKarte from '#lib/components/AuthKarte.svelte';
	import Feld from '#lib/components/Feld.svelte';
	import Meldung from '#lib/components/Meldung.svelte';

	/** @type {import('./$types').PageProps} */
	let { form } = $props();
	let sendet = $state(false);
	/** @type {Record<string,string>} */
	const fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head><title>{t('app.titel', { seite: t('login.seite') })}</title></svelte:head>

<AuthKarte titel={t('login.titel')} untertitel={t('login.untertitel')}>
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
		{#if form?.meldung}
			<Meldung art="fehler">
				{t(form.meldung, { minuten: /** @type {any} */ (form).minuten ?? 15 })}
			</Meldung>
		{/if}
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
			autocomplete="current-password"
		/>
		<button class="btn btn-primaer" disabled={sendet}>
			{t(sendet ? 'login.laeuft' : 'login.anmelden')}
		</button>
	</form>
	{#snippet fuss()}
		{t('login.kein_konto')} <a href="/registrieren">{t('login.registrieren')}</a>
	{/snippet}
</AuthKarte>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
</style>
