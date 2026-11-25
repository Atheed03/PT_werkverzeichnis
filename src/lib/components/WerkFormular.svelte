<script>
	import { untrack } from 'svelte';
	import { enhance } from '$app/forms';
	import Kopf from './Kopf.svelte';
	import Feld from './Feld.svelte';
	import FaktorSlider from './FaktorSlider.svelte';
	import PreisKarte from './PreisKarte.svelte';
	import Aufschluesselung from './Aufschluesselung.svelte';
	import Meldung from './Meldung.svelte';
	import { berechnePreis, formatBetrag, aehnlicheWerke } from '#lib/preis.js';
	import { zahl, validiereSchritt1, TECHNIKEN } from '#lib/validierung.js';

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
		return ['titel', 'breite', 'hoehe', 'jahr'].some((k) => k in f);
	}

	function weiter() {
		fehler = validiereSchritt1({ titel, breite, hoehe, jahr });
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
		titel={modus === 'neu' ? 'Neues Werk' : 'Werk bearbeiten'}
		untertitel="Schritt 1 von 2"
		zurueck={abbrechen}
	/>
{:else}
	<Kopf
		titel="Preis berechnen"
		untertitel="Schritt 2 von 2 · {titel}, {breite} × {hoehe} cm"
		onzurueck={zurueck}
	/>
{/if}

<form
	method="POST"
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
		<div class="foto" aria-hidden="true">
			<svg viewBox="0 0 24 24">
				<path d="M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
			</svg>
			<span>Foto-Upload folgt in einer späteren Version</span>
		</div>
		<Feld
			label="Titel"
			name="titel"
			pflicht
			bind:value={titel}
			fehler={fehler.titel}
			placeholder="z. B. Morgenlicht"
		/>
		<Feld label="Technik" name="technik" bind:value={technik} optionen={TECHNIKEN} />
		<div class="zwei">
			<Feld
				label="Breite (cm)"
				name="breite"
				pflicht
				inputmode="decimal"
				bind:value={breite}
				fehler={fehler.breite}
			/>
			<Feld
				label="Höhe (cm)"
				name="hoehe"
				pflicht
				inputmode="decimal"
				bind:value={hoehe}
				fehler={fehler.hoehe}
			/>
		</div>
		<Feld label="Jahr" name="jahr" inputmode="numeric" bind:value={jahr} fehler={fehler.jahr} />
		<p class="hinweis">* Pflichtfeld. Alles andere kannst du später ergänzen.</p>
		<button type="button" class="btn btn-primaer" onclick={weiter}>Weiter zum Preis</button>
	</div>

	<div class="inhalt" hidden={schritt !== 2}>
		{#if form?.meldung}<Meldung art="fehler">{form.meldung}</Meldung>{/if}
		<PreisKarte betrag={formatBetrag(ergebnis.total, w)} />
		<FaktorSlider bind:value={faktor} fehler={fehler.faktor} />
		<Feld
			label="Material und Rahmen ({w})"
			name="material"
			inputmode="decimal"
			bind:value={material}
			fehler={fehler.material}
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
				<h2>Deine ähnlichen Werke</h2>
				<ul>
					{#each aehnliche as a (a.id)}
						<li>
							<span>
								<strong>{a.titel}</strong>
								<small>
									{a.breite} × {a.hoehe} cm · Faktor {a.faktor} · {a.status === 'verkauft'
										? 'verkauft'
										: 'verfügbar'}
								</small>
							</span>
							<span>{formatBetrag(a.preis, w)}</span>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		<button class="btn btn-primaer" disabled={speichert}>
			{speichert
				? 'Wird gespeichert …'
				: modus === 'neu'
					? 'Preis übernehmen und speichern'
					: 'Änderungen speichern'}
		</button>
	</div>
</form>

<style>
	.foto {
		height: 120px;
		border: 1.5px dashed var(--rand);
		border-radius: var(--radius);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 6px;
		color: var(--text-grau);
		font-size: 13px;
	}
	.foto svg {
		width: 26px;
		height: 26px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
	}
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
