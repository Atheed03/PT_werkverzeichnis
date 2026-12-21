<script>
	import { t, sprache, formatDatum, technikName } from '#lib/i18n/index.js';
	import { enhance } from '$app/forms';
	import Kopf from '#lib/components/Kopf.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import StatusBadge from '#lib/components/StatusBadge.svelte';
	import WerkBild from '#lib/components/WerkBild.svelte';
	import Dialog from '#lib/components/Dialog.svelte';
	import Feld from '#lib/components/Feld.svelte';
	import { formatBetrag } from '#lib/preis.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	const werk = $derived(data.werk);
	const meldungen = /** @type {Record<string,string>} */ ({
		gespeichert: 'detail.gespeichert',
		aktualisiert: 'detail.aktualisiert',
		verfuegbar: 'detail.verfuegbar',
		reserviert: 'detail.reserviert',
		freigegeben: 'detail.freigegeben',
		fertig: 'detail.fertig_ok'
	});

	let verkaufOffen = $state(false);
	let loeschenOffen = $state(false);
	let sendet = $state(false);
	let datum = $state(heute());

	function heute() {
		const d = new Date();
		return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
	}

	/** @type {import('$app/forms').SubmitFunction} */
	const absenden = () => {
		sendet = true;
		return async ({ update }) => {
			await update();
			sendet = false;
		};
	};
</script>

<svelte:head><title>{t('app.titel', { seite: werk.titel })}</title></svelte:head>

<Kopf titel={t('detail.titel')} zurueck="/" />

<div class="inhalt">
	{#if data.meldung && meldungen[data.meldung]}
		<Meldung>{t(meldungen[data.meldung])}</Meldung>
	{/if}

	<WerkBild
		titel={werk.titel}
		bildId={werk.bildId}
		lazy={false}
		hoehe="230px"
		verkauft={werk.status === 'verkauft'}
	/>

	<section class="werkinfo">
		<div class="titelzeile">
			<h2>{werk.titel}</h2>
			<StatusBadge status={werk.status} />
		</div>
		<p class="masse">
			{[
				werk.technik && technikName(werk.technik),
				t('allg.cm', { breite: werk.breite, hoehe: werk.hoehe }),
				werk.jahr
			]
				.filter(Boolean)
				.join(' · ')}
		</p>
		<p class="preis">{formatBetrag(werk.preis, data.waehrung, sprache())}</p>
		<p class="details">
			{t('detail.faktor_material', {
				faktor: werk.faktor,
				material: formatBetrag(werk.material, data.waehrung, sprache())
			})}
		</p>
		{#if werk.versand > 0}
			<p class="details">
				{t('detail.versand', {
					versand: formatBetrag(werk.versand, data.waehrung, sprache()),
					total: formatBetrag(werk.preis + werk.versand, data.waehrung, sprache())
				})}
			</p>
		{/if}
		{#if werk.status === 'verkauft' && werk.verkauftAm}
			<p class="details">{t('detail.verkauft_am', { datum: formatDatum(werk.verkauftAm) })}</p>
		{/if}
	</section>

	{#if werk.beschreibung}
		<section class="beschreibung">
			<h3>{t('detail.beschreibung')}</h3>
			<p>{werk.beschreibung}</p>
		</section>
	{/if}

	<div class="aktionen">
		{#if form?.aktion === 'reserviert' || (form?.aktion === 'verkauft' && form.fehler === 'f.status')}
			<Meldung art="fehler">{t(form.fehler)}</Meldung>
		{/if}
		<div class="button-reihe">
			<a class="btn btn-sekundaer" href="/werke/{werk.id}/bearbeiten">{t('allg.bearbeiten')}</a>
			{#if werk.status === 'verfuegbar' || werk.status === 'reserviert'}
				<button class="btn btn-primaer" onclick={() => (verkaufOffen = true)}>
					{t('detail.als_verkauft')}
				</button>
			{:else}
				<!-- sold → available again, planned → finished -->
				<form method="POST" action="?/verfuegbar" use:enhance={absenden}>
					<button
						class="btn {werk.status === 'geplant' ? 'btn-primaer' : 'btn-sekundaer'}"
						disabled={sendet}
					>
						{t(werk.status === 'geplant' ? 'detail.fertig' : 'detail.wieder_verfuegbar')}
					</button>
				</form>
			{/if}
		</div>
		{#if werk.status === 'verfuegbar'}
			<form method="POST" action="?/reserviert" use:enhance={absenden}>
				<button class="btn btn-sekundaer breit" disabled={sendet}>{t('detail.reservieren')}</button>
			</form>
		{:else if werk.status === 'reserviert'}
			<form method="POST" action="?/verfuegbar" use:enhance={absenden}>
				<button class="btn btn-sekundaer breit" disabled={sendet}>
					{t('detail.reservierung_aufheben')}
				</button>
			</form>
		{/if}
		<button class="loeschen" onclick={() => (loeschenOffen = true)}>{t('detail.loeschen')}</button>
	</div>
</div>

<Dialog bind:offen={verkaufOffen} titel={t('verkauf.titel')}>
	<form method="POST" action="?/verkauft" use:enhance={absenden} class="dialog-form">
		<p>
			{t('verkauf.text', { titel: werk.titel })}
		</p>
		<Feld
			label={t('verkauf.datum')}
			name="verkauftAm"
			type="date"
			max={heute()}
			bind:value={datum}
			fehler={form?.aktion === 'verkauft' ? form.fehler : ''}
		/>
		<div class="button-reihe">
			<button type="button" class="btn btn-sekundaer" onclick={() => (verkaufOffen = false)}>
				{t('allg.abbrechen')}
			</button>
			<button class="btn btn-primaer" disabled={sendet}>{t('allg.bestaetigen')}</button>
		</div>
	</form>
</Dialog>

<Dialog bind:offen={loeschenOffen} titel={t('loeschen.titel')}>
	<form method="POST" action="?/loeschen" use:enhance={absenden} class="dialog-form">
		<p>{t('loeschen.text', { titel: werk.titel })}</p>
		{#if form?.aktion === 'loeschen'}<Meldung art="fehler">{t(form.fehler)}</Meldung>{/if}
		<div class="button-reihe">
			<button type="button" class="btn btn-sekundaer" onclick={() => (loeschenOffen = false)}>
				{t('allg.abbrechen')}
			</button>
			<button class="btn btn-gefahr" disabled={sendet}>{t('allg.loeschen')}</button>
		</div>
	</form>
</Dialog>

<style>
	.werkinfo {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.titelzeile {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
	}
	h2 {
		font-size: 24px;
		font-weight: 600;
	}
	.masse {
		color: var(--text-grau);
		font-size: 15px;
	}
	.preis {
		font-size: 26px;
		font-weight: 600;
		margin-top: 6px;
	}
	.details {
		color: var(--text-grau);
		font-size: 13px;
	}
	.aktionen {
		display: flex;
		flex-direction: column;
		gap: 12px;
		margin-top: 12px;
	}
	.aktionen form {
		display: contents;
	}
	.breit {
		width: 100%;
	}
	.beschreibung h3 {
		font-size: 13px;
		font-weight: 600;
		color: var(--text-grau);
		margin-bottom: 4px;
	}
	.beschreibung p {
		font-size: 15px;
		line-height: 1.5;
		/* keep the line breaks of the description */
		white-space: pre-line;
		overflow-wrap: anywhere;
	}
	.loeschen {
		background: none;
		border: none;
		color: var(--rot);
		font-size: 14px;
		min-height: 44px;
		padding: 0 16px;
		cursor: pointer;
		align-self: center;
	}
	.dialog-form {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	.dialog-form p {
		color: var(--text-sekundaer);
		font-size: 15px;
		line-height: 1.4;
	}
</style>
