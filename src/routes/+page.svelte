<script>
	import { t } from '#lib/i18n/index.js';
	import Kopf from '#lib/components/Kopf.svelte';
	import WerkKarte from '#lib/components/WerkKarte.svelte';
	import Meldung from '#lib/components/Meldung.svelte';
	import { enhance } from '$app/forms';

	/** @type {import('./$types').PageProps} */
	let { data } = $props();

	// "reserved" and "planned" only appear when they are used, so the chips stay short
	const filter = $derived(
		[
			{ wert: null, label: 'werke.filter_alle', anzahl: data.anzahl.alle, immer: true },
			{
				wert: 'verfuegbar',
				label: 'status.verfuegbar',
				anzahl: data.anzahl.verfuegbar,
				immer: true
			},
			{ wert: 'reserviert', label: 'status.reserviert', anzahl: data.anzahl.reserviert },
			{ wert: 'verkauft', label: 'status.verkauft', anzahl: data.anzahl.verkauft, immer: true },
			{ wert: 'geplant', label: 'status.geplant', anzahl: data.anzahl.geplant }
		].filter((f) => f.immer || f.anzahl > 0 || data.status === f.wert)
	);

	const untertitel = $derived(
		data.anzahl.alle === 0
			? t('werke.keine_erfasst')
			: t(data.anzahl.alle === 1 ? 'werke.anzahl_eins' : 'werke.anzahl', {
					anzahl: data.anzahl.alle,
					verfuegbar: data.anzahl.verfuegbar
				})
	);
</script>

<svelte:head><title>{t('app.titel', { seite: t('werke.titel') })}</title></svelte:head>

<Kopf titel={t('werke.titel')} {untertitel} gross>
	{#snippet aktion()}
		{#if data.anzahl.alle > 0}
			<a class="neu" href="/werke/neu">
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
				{t('werke.neu')}<span class="visually-hidden">{t('werke.neu_zusatz')}</span>
			</a>
		{/if}
	{/snippet}
</Kopf>

<div class="inhalt">
	{#if data.meldung?.art === 'verkauft'}
		{@const m = data.meldung}
		<Meldung>
			{t('meldung.verkauft', { titel: m.titel ?? '' })}
			{#snippet aktion()}
				{#if m.id}
					<form method="POST" action="/werke/{m.id}?/rueckgaengig" use:enhance>
						<input type="hidden" name="status" value={m.vorher} />
						<button class="rueckgaengig">{t('meldung.rueckgaengig')}</button>
					</form>
				{/if}
			{/snippet}
		</Meldung>
	{:else if data.meldung?.art === 'rueckgaengig'}
		<Meldung>{t('meldung.rueckgaengig_ok', { titel: data.meldung.titel ?? '' })}</Meldung>
	{:else if data.meldung?.art === 'beispieldaten'}
		<Meldung>{t('meldung.beispieldaten')}</Meldung>
	{:else if data.meldung?.art === 'geloescht'}
		<Meldung>{t('meldung.geloescht', { titel: data.meldung.titel ?? '' })}</Meldung>
	{/if}

	{#if data.anzahl.alle === 0}
		<section class="leer">
			<div class="symbol" aria-hidden="true">
				<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5" /></svg>
			</div>
			<h2>{t('werke.leer_titel')}</h2>
			<p>{t('werke.leer_text')}</p>
			<a class="btn btn-primaer" href="/werke/neu">{t('werke.erstes')}</a>
			<form method="POST" action="?/beispieldaten" use:enhance class="beispiel">
				<button class="btn btn-sekundaer">{t('werke.beispieldaten')}</button>
			</form>
		</section>
	{:else}
		<nav class="chips" aria-label={t('werke.filter_label')}>
			{#each filter as f (f.label)}
				<a
					href={f.wert ? `/?status=${f.wert}` : '/'}
					class:aktiv={data.status === f.wert}
					aria-current={data.status === f.wert ? 'true' : undefined}
					data-sveltekit-noscroll
				>
					{t(f.label)} <span>{f.anzahl}</span>
				</a>
			{/each}
		</nav>

		{#if data.werke.length === 0}
			<p class="keine">
				{t(`werke.keine_${data.status}`)}
			</p>
		{:else}
			<ul class="raster">
				{#each data.werke as werk (werk.id)}
					<li><WerkKarte {werk} waehrung={data.waehrung} /></li>
				{/each}
			</ul>
		{/if}
	{/if}
</div>

<style>
	.neu {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		height: 44px;
		padding: 0 16px 0 12px;
		border-radius: 999px;
		background: var(--akzent);
		color: var(--auf-akzent);
		font-weight: 600;
		font-size: 14px;
		text-decoration: none;
	}
	.neu svg {
		width: 18px;
		height: 18px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.2;
		stroke-linecap: round;
	}
	.chips {
		display: flex;
		gap: 8px;
		flex-wrap: wrap;
	}
	.chips a {
		height: 44px;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 0 14px;
		border: 1px solid var(--rand);
		border-radius: 999px;
		font-size: 14px;
		text-decoration: none;
		color: var(--text);
	}
	.chips a span {
		color: var(--text-grau);
		font-size: 12px;
	}
	.chips a.aktiv {
		background: var(--akzent-hell);
		border-color: var(--akzent);
		color: var(--akzent-dunkel);
		font-weight: 600;
	}
	.chips a.aktiv span {
		color: var(--akzent-dunkel);
	}
	.raster {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}
	.rueckgaengig {
		height: 44px;
		padding: 0 10px;
		border: none;
		background: none;
		color: inherit;
		font: inherit;
		font-weight: 600;
		text-decoration: underline;
		cursor: pointer;
	}
	.keine {
		color: var(--text-grau);
		font-size: 14px;
		text-align: center;
		padding: 40px 0;
	}
	.leer {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 12px;
		padding-top: 100px;
	}
	.symbol {
		width: 96px;
		height: 96px;
		border-radius: 50%;
		background: var(--akzent-hell);
		display: grid;
		place-items: center;
		color: var(--akzent);
		margin-bottom: 4px;
	}
	.symbol svg {
		width: 40px;
		height: 40px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
		stroke-linejoin: round;
	}
	.leer h2 {
		font-size: 20px;
		font-weight: 600;
	}
	.beispiel {
		width: 100%;
	}
	.leer p {
		color: var(--text-grau);
		font-size: 15px;
		max-width: 280px;
		margin-bottom: 8px;
	}
</style>
