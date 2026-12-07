<script>
	import { enhance } from '$app/forms';
	import AuthKarte from '#lib/components/AuthKarte.svelte';
	import Feld from '#lib/components/Feld.svelte';
	import { PASSWORT_MIN } from '#lib/validierung.js';

	/** @type {import('./$types').PageProps} */
	let { form } = $props();
	let sendet = $state(false);
	/** @type {Record<string,string>} */
	const fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head><title>Registrieren · Werkverzeichnis</title></svelte:head>

<AuthKarte
	titel="Konto erstellen"
	untertitel="Dein Werkverzeichnis ist privat. Nur du siehst deine Werke und Preise."
>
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
		<Feld
			label="Name"
			name="name"
			value={form?.name ?? ''}
			fehler={fehler.name}
			autocomplete="name"
		/>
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
			hinweis="Mindestens {PASSWORT_MIN} Zeichen"
			autocomplete="new-password"
		/>
		<button class="btn btn-primaer" disabled={sendet}>
			{sendet ? 'Wird erstellt …' : 'Konto erstellen'}
		</button>
	</form>
	{#snippet fuss()}
		Schon ein Konto? <a href="/login">Anmelden</a>
	{/snippet}
</AuthKarte>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
</style>
