<script>
	import { t, sprache, technikName } from '#lib/i18n/index.js';
	import { untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import Kopf from './Kopf.svelte';
	import Feld from './Feld.svelte';
	import FotoAuswahl from './FotoAuswahl.svelte';
	import FaktorSlider from './FaktorSlider.svelte';
	import PreisKarte from './PreisKarte.svelte';
	import Aufschluesselung from './Aufschluesselung.svelte';
	import Meldung from './Meldung.svelte';
	import Auswahlgruppe from './Auswahlgruppe.svelte';
	import { berechnePreis, formatBetrag, aehnlicheWerke } from '#lib/preis.js';
	import { zahl, validiereSchritt1, TECHNIKEN, BESCHREIBUNG_MAX } from '#lib/validierung.js';

	/**
	 * @type {{
	 *   modus: 'neu' | 'bearbeiten',
	 *   werk?: import('#lib/server/werke.js').Werk | null,
	 *   vorlage?: Record<string, string>,
	 *   einstellungen: import('#lib/server/werke.js').Einstellungen,
	 *   vergleich: import('#lib/server/werke.js').Werk[],
	 *   form?: { fehler?: Record<string,string>, werte?: Record<string, any>, meldung?: string } | null,
	 *   abbrechen: string
	 * }}
	 */
	let {
		modus,
		werk = null,
		vorlage = {},
		einstellungen,
		vergleich,
		form = null,
		abbrechen
	} = $props();

	// Initial values are copied once into local state on purpose (the form is edited locally).
	const init = untrack(() => {
		const start = /** @type {Record<string, any>} */ (form?.werte ?? werk ?? vorlage);
		const f = form?.fehler ?? {};
		return {
			titel: String(start.titel ?? ''),
			technik: String(start.technik || 'Acryl'),
			breite: String(start.breite ?? ''),
			hoehe: String(start.hoehe ?? ''),
			jahr: String(start.jahr ?? (modus === 'neu' ? new Date().getFullYear() : '')),
			faktor: Number(start.faktor ?? einstellungen.standardfaktor),
			material: String(start.material ?? ''),
			versand: start.versand ? String(start.versand) : '',
			beschreibung: String(start.beschreibung ?? ''),
			stand: start.stand === 'geplant' || start.status === 'geplant' ? 'geplant' : 'verfuegbar',
			fehler: f,
			schritt: form?.fehler && hatSchritt1Fehler(f) ? 1 : form ? 2 : 1
		};
	});
	let titel = $state(init.titel);
	let technik = $state(init.technik);
	let breite = $state(init.breite);
	let hoehe = $state(init.hoehe);
	let jahr = $state(init.jahr);
	let faktor = $state(init.faktor);
	let material = $state(init.material);
	let versand = $state(init.versand);
	let beschreibung = $state(init.beschreibung);
	let stand = $state(init.stand);

	/** @type {Record<string, string>} */
	let fehler = $state(init.fehler);
	let schritt = $state(init.schritt);
	let speichert = $state(false);

	const ergebnis = $derived(
		berechnePreis({
			breite: zahl(breite) ?? 0,
			hoehe: zahl(hoehe) ?? 0,
			faktor,
			material: zahl(material) ?? 0,
			versand: zahl(versand) ?? 0,
			rundung: einstellungen.rundung
		})
	);
	const aehnliche = $derived(
		aehnlicheWerke(
			vergleich.filter((w) => w.id !== werk?.id),
			zahl(breite) ?? 0,
			zahl(hoehe) ?? 0
		)
	);
	const w = $derived(einstellungen.waehrung);

	/** @param {Record<string,string>} f */
	function hatSchritt1Fehler(f) {
		return ['bild', 'titel', 'technik', 'breite', 'hoehe', 'jahr', 'beschreibung'].some(
			(k) => k in f
		);
	}

	function weiter() {
		fehler = validiereSchritt1({ titel, technik, breite, hoehe, jahr, beschreibung });
		if (Object.keys(fehler).length === 0) {
			schritt = 2;
			window.scrollTo({ top: 0 });
		} else {
			/** @type {HTMLElement | null} */ (document.querySelector('[aria-invalid="true"]'))?.focus();
		}
	}

	function zurueck() {
		schritt = 1;
		window.scrollTo({ top: 0 });
	}
</script>

{#if schritt === 1}
	<Kopf
		titel={t(modus === 'neu' ? 'formular.neu' : 'formular.bearbeiten')}
		untertitel={t('formular.schritt1')}
		zurueck={abbrechen}
	/>
{:else}
	<Kopf
		titel={t('formular.preis_titel')}
		untertitel={t('formular.schritt2', { titel, breite, hoehe })}
		onzurueck={zurueck}
	/>
{/if}

<form
	method="POST"
	enctype="multipart/form-data"
	novalidate
	use:enhance={() => {
		speichert = true;
		return async ({ result, update }) => {
			speichert = false;
			if (result.type === 'failure') {
				fehler = /** @type {any} */ (result.data)?.fehler ?? {};
				if (hatSchritt1Fehler(fehler)) schritt = 1;
			}
			await update({ reset: false });
		};
	}}
>
	<div class="inhalt" hidden={schritt !== 1}>
		<FotoAuswahl bildId={werk?.bildId} fehler={fehler.bild} />
		<Feld
			label={t('formular.titel')}
			name="titel"
			pflicht
			bind:value={titel}
			fehler={fehler.titel}
			placeholder={t('formular.titel_beispiel')}
		/>
		<Feld
			label={t('formular.technik')}
			name="technik"
			bind:value={technik}
			fehler={fehler.technik}
			optionen={TECHNIKEN.map((x) => ({ wert: x, label: technikName(x) }))}
		/>
		<div class="zwei">
			<Feld
				label={t('formular.breite')}
				name="breite"
				pflicht
				inputmode="decimal"
				bind:value={breite}
				fehler={fehler.breite}
			/>
			<Feld
				label={t('formular.hoehe')}
				name="hoehe"
				pflicht
				inputmode="decimal"
				bind:value={hoehe}
				fehler={fehler.hoehe}
			/>
		</div>
		<Feld
			label={t('formular.jahr')}
			name="jahr"
			inputmode="numeric"
			bind:value={jahr}
			fehler={fehler.jahr}
		/>
		<Feld
			label={t('formular.beschreibung')}
			name="beschreibung"
			mehrzeilig
			maxlength={BESCHREIBUNG_MAX}
			bind:value={beschreibung}
			fehler={fehler.beschreibung}
			hinweis={t('formular.beschreibung_hinweis')}
		/>
		{#if modus === 'neu'}
			<!-- planned works and commissions (wish from the usability test) -->
			<Auswahlgruppe
				label={t('formular.stand')}
				name="stand"
				bind:value={stand}
				optionen={[
					{ wert: 'verfuegbar', label: t('formular.stand_fertig') },
					{ wert: 'geplant', label: t('formular.stand_geplant') }
				]}
			/>
		{/if}
		<p class="hinweis">{t('formular.pflicht')}</p>
		<button type="button" class="btn btn-primaer" onclick={weiter}>{t('formular.weiter')}</button>
	</div>

	<div class="inhalt" hidden={schritt !== 2}>
		{#if form?.meldung}<Meldung art="fehler">{t(form.meldung)}</Meldung>{/if}
		<PreisKarte betrag={formatBetrag(ergebnis.total, w, sprache())} />
		<FaktorSlider bind:value={faktor} fehler={fehler.faktor} />
		<Feld
			label={t('preis.material_feld', { waehrung: w })}
			name="material"
			inputmode="decimal"
			bind:value={material}
			fehler={fehler.material}
			placeholder="0"
		/>
		<Feld
			label={t('preis.versand_feld', { waehrung: w })}
			name="versand"
			inputmode="decimal"
			bind:value={versand}
			fehler={fehler.versand}
			hinweis={t('preis.versand_hinweis')}
			placeholder="0"
		/>
		<Aufschluesselung
			breite={zahl(breite) ?? 0}
			hoehe={zahl(hoehe) ?? 0}
			{faktor}
			{ergebnis}
			waehrung={w}
		/>

		{#if aehnliche.length > 0}
			<section class="aehnlich">
				<h2>{t('formular.aehnliche')}</h2>
				<ul>
					{#each aehnliche as a (a.id)}
						<li>
							<span>
								<strong>{a.titel}</strong>
								<small>
									{t('formular.aehnlich_zeile', {
										masse: t('allg.cm', { breite: a.breite, hoehe: a.hoehe }),
										faktor: a.faktor,
										status: t(`status.${a.status}_klein`)
									})}
								</small>
							</span>
							<span>{formatBetrag(a.preis, w, sprache())}</span>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		<button class="btn btn-primaer" disabled={speichert}>
			{speichert
				? t('allg.speichert')
				: modus === 'neu'
					? t('formular.uebernehmen')
					: t('formular.aenderungen_speichern')}
		</button>
	</div>
</form>

<style>
	.zwei {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}
	.hinweis {
		font-size: 12px;
		color: var(--text-grau);
	}
	.aehnlich h2 {
		font-size: 15px;
		font-weight: 600;
		margin-bottom: 8px;
	}
	ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		padding: 10px 0;
		border-top: 1px solid var(--rand-hell);
		font-size: 14px;
	}
	li span:first-child {
		display: flex;
		flex-direction: column;
	}
	small {
		color: var(--text-grau);
		font-size: 12px;
	}
	[hidden] {
		display: none;
	}
</style>
