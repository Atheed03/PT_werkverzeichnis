<script>
	import { t, sprache } from '#lib/i18n/index.js';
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
	let versand = $state('');
	let faktor = $state(untrack(() => data.einstellungen.standardfaktor));

	/** @param {string} wert */
	const pruefe = (wert) => {
		const n = zahl(wert);
		return n !== null && (Number.isNaN(n) || n < 0) ? 'f.positive_zahl' : '';
	};

	const ergebnis = $derived(
		berechnePreis({
			breite: zahl(breite) ?? 0,
			hoehe: zahl(hoehe) ?? 0,
			faktor,
			material: zahl(material) ?? 0,
			versand: zahl(versand) ?? 0,
			rundung: data.einstellungen.rundung
		})
	);
	const w = $derived(data.einstellungen.waehrung);
	const vollstaendig = $derived((zahl(breite) ?? 0) > 0 && (zahl(hoehe) ?? 0) > 0);
	const neuLink = $derived(
		'/werke/neu?' +
			new URLSearchParams({ breite, hoehe, faktor: String(faktor), material, versand }).toString()
	);
</script>

<svelte:head><title>{t('app.titel', { seite: t('rechner.titel') })}</title></svelte:head>

<Kopf titel={t('rechner.titel')} untertitel={t('rechner.untertitel')} />

<div class="inhalt">
	<div class="zwei">
		<Feld
			label={t('formular.breite')}
			name="breite"
			inputmode="decimal"
			bind:value={breite}
			fehler={pruefe(breite)}
			placeholder={t('rechner.beispiel_breite')}
		/>
		<Feld
			label={t('formular.hoehe')}
			name="hoehe"
			inputmode="decimal"
			bind:value={hoehe}
			fehler={pruefe(hoehe)}
			placeholder={t('rechner.beispiel_hoehe')}
		/>
	</div>
	<PreisKarte
		betrag={vollstaendig ? formatBetrag(ergebnis.total, w, sprache()) : '–'}
		label={t(vollstaendig ? 'preis.empfohlen' : 'preis.masse_fehlen')}
	/>
	<FaktorSlider bind:value={faktor} />
	<Feld
		label={t('preis.material_feld', { waehrung: w })}
		name="material"
		inputmode="decimal"
		bind:value={material}
		fehler={pruefe(material)}
		placeholder="0"
	/>
	<Feld
		label={t('preis.versand_feld', { waehrung: w })}
		name="versand"
		inputmode="decimal"
		bind:value={versand}
		fehler={pruefe(versand)}
		hinweis={t('preis.versand_hinweis')}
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
		<a class="btn btn-sekundaer" href={neuLink}>{t('rechner.als_werk')}</a>
		<!-- planned works and commissions (wish from the usability test) -->
		<a class="btn btn-sekundaer" href="{neuLink}&stand=geplant">{t('rechner.als_geplant')}</a>
	{/if}
</div>

<style>
	.zwei {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}
</style>
