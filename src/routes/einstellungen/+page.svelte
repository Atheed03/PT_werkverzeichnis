<script>
	import { untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import Kopf from '#lib/components/Kopf.svelte';
	import Feld from '#lib/components/Feld.svelte';
	import FaktorSlider from '#lib/components/FaktorSlider.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import Auswahlgruppe from '#lib/components/Auswahlgruppe.svelte';
	import { RUNDUNGEN, WAEHRUNGEN } from '#lib/validierung.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	const start = untrack(() => data.einstellungen);
	let standardfaktor = $state(start.standardfaktor);
	let waehrung = $state(start.waehrung);
	let rundung = $state(String(start.rundung));
	let speichert = $state(false);
	let design = $state(untrack(() => data.design));

	/** @type {HTMLFormElement | undefined} */
	let designForm = $state();

	/** @param {string} wert */
	function designGewaehlt(wert) {
		// apply immediately, the server stores the choice in a cookie
		document.documentElement.dataset.design = wert;
		designForm?.requestSubmit();
	}
	/** @type {Record<string,string>} */
	const fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head><title>Einstellungen · Werkverzeichnis</title></svelte:head>

<Kopf titel="Einstellungen" untertitel="Standardwerte für neue Berechnungen" />

<form
	method="POST"
	action="?/speichern"
	class="inhalt formular"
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

<form
	method="POST"
	action="?/darstellung"
	class="bereich"
	bind:this={designForm}
	use:enhance={() =>
		async ({ update }) => {
			await update({ reset: false, invalidateAll: false });
		}}
>
	<Auswahlgruppe
		label="Darstellung"
		name="design"
		bind:value={design}
		optionen={[
			{ wert: 'hell', label: 'Hell' },
			{ wert: 'dunkel', label: 'Dunkel' },
			{ wert: 'system', label: 'System' }
		]}
		onchange={designGewaehlt}
	/>
	<noscript><button class="btn btn-sekundaer">Übernehmen</button></noscript>
</form>

<section class="konto" aria-labelledby="konto-titel">
	<h2 id="konto-titel">Konto</h2>
	<p><strong>{data.user?.name}</strong><br />{data.user?.email}</p>
	<form method="POST" action="/abmelden">
		<button class="btn btn-sekundaer">Abmelden</button>
	</form>
</section>

<style>
	.formular {
		padding-bottom: 28px;
	}
	.bereich {
		margin: 0 var(--seitenrand) 24px;
		padding-top: 20px;
		border-top: 1px solid var(--rand-hell);
	}
	.konto {
		margin: 0 var(--seitenrand) calc(var(--nav-hoehe) + 24px);
		padding-top: 20px;
		border-top: 1px solid var(--rand-hell);
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.konto h2 {
		font-size: 17px;
		font-weight: 600;
	}
	.konto p {
		font-size: 14px;
		color: var(--text-grau);
		line-height: 1.5;
	}
	.konto p strong {
		color: var(--text);
		font-weight: 500;
	}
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
