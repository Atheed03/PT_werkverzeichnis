<script>
	import { untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import Kopf from '#lib/components/Kopf.svelte';
	import Feld from '#lib/components/Feld.svelte';
	import FaktorSlider from '#lib/components/FaktorSlider.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { RUNDUNGEN, WAEHRUNGEN } from '#lib/validierung.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	const start = untrack(() => data.einstellungen);
	let standardfaktor = $state(start.standardfaktor);
	let waehrung = $state(start.waehrung);
	let rundung = $state(String(start.rundung));
	let speichert = $state(false);
	/** @type {Record<string,string>} */
	const fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head><title>Einstellungen · Werkverzeichnis</title></svelte:head>

<Kopf titel="Einstellungen" untertitel="Standardwerte für neue Berechnungen" />

<form
	method="POST"
	class="inhalt"
	use:enhance={() => {
		speichert = true;
		return async ({ update }) => {
			await update({ reset: false });
			speichert = false;
		};
	}}
>
	{#if form?.gespeichert}<Meldung>Einstellungen gespeichert</Meldung>{/if}
	{#if form?.meldung}<Meldung art="fehler">{form.meldung}</Meldung>{/if}

	<FaktorSlider
		bind:value={standardfaktor}
		name="standardfaktor"
		label="Standardfaktor"
		fehler={fehler.standardfaktor}
	/>
	<Feld
		label="Währung"
		name="waehrung"
		bind:value={waehrung}
		optionen={WAEHRUNGEN}
		fehler={fehler.waehrung}
	/>
	<Feld
		label="Preise runden auf"
		name="rundung"
		bind:value={rundung}
		optionen={RUNDUNGEN.map((r) => ({
			wert: String(r),
			label: r === 1 ? 'Nicht runden' : `${waehrung} ${r}`
		}))}
		fehler={fehler.rundung}
		hinweis="Gilt für neu gespeicherte Preise."
	/>

	<div class="info">
		<p class="label">So wird gerechnet</p>
		<p>(Breite + Höhe) × Faktor + Material</p>
		<p class="beispiel">Beispiel: (60 + 80) × 7.5 + 100 = 1'150</p>
	</div>

	<button class="btn btn-primaer" disabled={speichert}>
		{speichert ? 'Wird gespeichert …' : 'Speichern'}
	</button>
</form>

<style>
	.info {
		background: var(--akzent-hell);
		border-radius: var(--radius);
		padding: 14px 16px;
		display: flex;
		flex-direction: column;
		gap: 4px;
		font-size: 15px;
	}
	.label {
		color: var(--akzent-dunkel);
		font-size: 14px;
	}
	.beispiel {
		color: var(--text-grau);
		font-size: 13px;
	}
</style>
