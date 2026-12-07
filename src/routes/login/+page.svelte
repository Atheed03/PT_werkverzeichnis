<script>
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

<svelte:head><title>Anmelden · Werkverzeichnis</title></svelte:head>

<AuthKarte titel="Willkommen zurück" untertitel="Melde dich an, um dein Werkverzeichnis zu öffnen.">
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
		{#if form?.meldung}<Meldung art="fehler">{form.meldung}</Meldung>{/if}
		<Feld
			label="E-Mail"
			name="email"
			type="email"
			value={form?.email ?? ''}
			fehler={fehler.email}
			autocomplete="email"
		/>
		<Feld
			label="Passwort"
			name="passwort"
			type="password"
			fehler={fehler.passwort}
			autocomplete="current-password"
		/>
		<button class="btn btn-primaer" disabled={sendet}>
			{sendet ? 'Wird angemeldet …' : 'Anmelden'}
		</button>
	</form>
	{#snippet fuss()}
		Noch kein Konto? <a href="/registrieren">Jetzt registrieren</a>
	{/snippet}
</AuthKarte>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
</style>
