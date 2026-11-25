<script>
	import { untrack } from 'svelte';
	import Kopf from '#lib/components/Kopf.svelte';
	import Feld from '#lib/components/Feld.svelte';
	import FaktorSlider from '#lib/components/FaktorSlider.svelte';
	import PreisKarte from '#lib/components/PreisKarte.svelte';
	import Aufschluesselung from '#lib/components/Aufschluesselung.svelte';
	import { berechnePreis, formatBetrag } from '#lib/preis.js';
	import { zahl } from '#lib/validierung.js';

	/** @type {import('./$types').PageProps} */
	let { data } = $props();

	let breite = $state('');
	let hoehe = $state('');
	let material = $state('');
	let faktor = $state(untrack(() => data.einstellungen.standardfaktor));

	/** @param {string} wert */
	const pruefe = (wert) => {
		const n = zahl(wert);
		return n !== null && (Number.isNaN(n) || n < 0) ? 'Bitte gib eine positive Zahl ein.' : '';
	};

	const ergebnis = $derived(
		berechnePreis({
			breite: zahl(breite) ?? 0,
			hoehe: zahl(hoehe) ?? 0,
			faktor,
			material: zahl(material) ?? 0,
			rundung: data.einstellungen.rundung
		})
	);
	const w = $derived(data.einstellungen.waehrung);
	const vollstaendig = $derived((zahl(breite) ?? 0) > 0 && (zahl(hoehe) ?? 0) > 0);
	const neuLink = $derived(
		`/werke/neu?breite=${encodeURIComponent(breite)}&hoehe=${encodeURIComponent(hoehe)}&faktor=${faktor}&material=${encodeURIComponent(material)}`
	);
</script>

<svelte:head><title>Schnellrechner · Werkverzeichnis</title></svelte:head>

<Kopf titel="Schnellrechner" untertitel="Preis schätzen, ohne Werk zu speichern" />

<div class="inhalt">
	<div class="zwei">
		<Feld
			label="Breite (cm)"
			name="breite"
			inputmode="decimal"
			bind:value={breite}
			fehler={pruefe(breite)}
			placeholder="z. B. 40"
		/>
		<Feld
			label="Höhe (cm)"
			name="hoehe"
			inputmode="decimal"
			bind:value={hoehe}
			fehler={pruefe(hoehe)}
			placeholder="z. B. 50"
		/>
	</div>
	<PreisKarte
		betrag={vollstaendig ? formatBetrag(ergebnis.total, w) : '–'}
		label={vollstaendig ? 'Empfohlener Preis' : 'Gib Breite und Höhe ein'}
	/>
	<FaktorSlider bind:value={faktor} />
	<Feld
		label="Material und Rahmen ({w})"
		name="material"
		inputmode="decimal"
		bind:value={material}
		fehler={pruefe(material)}
		placeholder="0"
	/>
	{#if vollstaendig}
		<Aufschluesselung
			breite={zahl(breite) ?? 0}
			hoehe={zahl(hoehe) ?? 0}
			{faktor}
			{ergebnis}
			waehrung={w}
		/>
		<a class="btn btn-sekundaer" href={neuLink}>Als neues Werk erfassen</a>
	{/if}
</div>

<style>
	.zwei {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}
</style>
