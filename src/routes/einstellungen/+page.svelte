<script>
	import { t, sprache } from '#lib/i18n/index.js';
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

	let gewaehlteSprache = $state(sprache());
	/** @type {HTMLFormElement | undefined} */
	let sprachForm = $state();

	/** @param {string} wert */
	function spracheGewaehlt(wert) {
		document.documentElement.lang = wert === 'en' ? 'en' : 'de-CH';
		sprachForm?.requestSubmit();
	}
	/** @type {Record<string,string>} */
	const fehler = $derived(form?.fehler ?? {});
</script>

<svelte:head><title>{t('app.titel', { seite: t('einstellungen.titel') })}</title></svelte:head>

<Kopf titel={t('einstellungen.titel')} untertitel={t('einstellungen.untertitel')} />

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
	{#if form?.gespeichert}<Meldung>{t('einstellungen.gespeichert')}</Meldung>{/if}
	{#if form?.meldung}<Meldung art="fehler">{t(form.meldung)}</Meldung>{/if}

	<FaktorSlider
		bind:value={standardfaktor}
		name="standardfaktor"
		label={t('faktor.standardfaktor')}
		fehler={fehler.standardfaktor}
	/>
	<Feld
		label={t('einstellungen.waehrung')}
		name="waehrung"
		bind:value={waehrung}
		optionen={WAEHRUNGEN}
		fehler={fehler.waehrung}
	/>
	<Feld
		label={t('einstellungen.runden')}
		name="rundung"
		bind:value={rundung}
		optionen={RUNDUNGEN.map((r) => ({
			wert: String(r),
			label: r === 1 ? t('einstellungen.nicht_runden') : `${waehrung} ${r}`
		}))}
		fehler={fehler.rundung}
		hinweis={t('einstellungen.runden_hinweis')}
	/>

	<div class="info">
		<p class="label">{t('einstellungen.formel_titel')}</p>
		<p>{t('einstellungen.formel')}</p>
		<p class="beispiel">{t('einstellungen.formel_beispiel')}</p>
	</div>

	<button class="btn btn-primaer" disabled={speichert}>
		{t(speichert ? 'allg.speichert' : 'allg.speichern')}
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
		label={t('einstellungen.darstellung')}
		name="design"
		bind:value={design}
		optionen={[
			{ wert: 'hell', label: t('einstellungen.hell') },
			{ wert: 'dunkel', label: t('einstellungen.dunkel') },
			{ wert: 'system', label: t('einstellungen.system') }
		]}
		onchange={designGewaehlt}
	/>
	<noscript><button class="btn btn-sekundaer">{t('einstellungen.uebernehmen')}</button></noscript>
</form>

<form method="POST" action="/sprache" class="bereich" bind:this={sprachForm} use:enhance>
	<input type="hidden" name="zurueck" value="/einstellungen" />
	<Auswahlgruppe
		label={t('einstellungen.sprache')}
		name="sprache"
		bind:value={gewaehlteSprache}
		optionen={[
			{ wert: 'de', label: 'Deutsch' },
			{ wert: 'en', label: 'English' }
		]}
		onchange={spracheGewaehlt}
	/>
	<noscript><button class="btn btn-sekundaer">{t('einstellungen.uebernehmen')}</button></noscript>
</form>

<section class="konto" aria-labelledby="konto-titel">
	<h2 id="konto-titel">{t('einstellungen.konto')}</h2>
	<p><strong>{data.user?.name}</strong><br />{data.user?.email}</p>
	<form method="POST" action="/abmelden">
		<button class="btn btn-sekundaer">{t('einstellungen.abmelden')}</button>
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
