<script>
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
		gespeichert: 'Werk gespeichert',
		aktualisiert: 'Änderungen gespeichert',
		verfuegbar: 'Werk ist wieder verfügbar'
	});

	let verkaufOffen = $state(false);
	let loeschenOffen = $state(false);
	let sendet = $state(false);
	let datum = $state(heute());

	function heute() {
		const d = new Date();
		return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
	}

	/** @param {string | null} iso */
	function formatDatum(iso) {
		if (!iso) return '';
		const [j, m, t] = iso.split('-');
		return `${t}.${m}.${j}`;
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

<svelte:head><title>{werk.titel} · Werkverzeichnis</title></svelte:head>

<Kopf titel="Werk" zurueck="/" />

<div class="inhalt">
	{#if data.meldung && meldungen[data.meldung]}
		<Meldung>{meldungen[data.meldung]}</Meldung>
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
			{[werk.technik, `${werk.breite} × ${werk.hoehe} cm`, werk.jahr].filter(Boolean).join(' · ')}
		</p>
		<p class="preis">{formatBetrag(werk.preis, data.waehrung)}</p>
		<p class="details">
			Faktor {werk.faktor} · Material {formatBetrag(werk.material, data.waehrung)}
		</p>
		{#if werk.status === 'verkauft' && werk.verkauftAm}
			<p class="details">Verkauft am {formatDatum(werk.verkauftAm)}</p>
		{/if}
	</section>

	<div class="aktionen">
		{#if werk.status === 'verfuegbar'}
			<div class="button-reihe">
				<a class="btn btn-sekundaer" href="/werke/{werk.id}/bearbeiten">Bearbeiten</a>
				<button class="btn btn-primaer" onclick={() => (verkaufOffen = true)}>Als verkauft</button>
			</div>
		{:else}
			<div class="button-reihe">
				<a class="btn btn-sekundaer" href="/werke/{werk.id}/bearbeiten">Bearbeiten</a>
				<form method="POST" action="?/verfuegbar" use:enhance={absenden}>
					<button class="btn btn-sekundaer" disabled={sendet}>Wieder verfügbar</button>
				</form>
			</div>
		{/if}
		<button class="loeschen" onclick={() => (loeschenOffen = true)}>Werk löschen</button>
	</div>
</div>

<Dialog bind:offen={verkaufOffen} titel="Als verkauft markieren?">
	<form method="POST" action="?/verkauft" use:enhance={absenden} class="dialog-form">
		<p>
			«{werk.titel}» erhält den Status «Verkauft» und erscheint nicht mehr im Filter «Verfügbar».
		</p>
		<Feld
			label="Verkaufsdatum"
			name="verkauftAm"
			type="date"
			max={heute()}
			bind:value={datum}
			fehler={form?.aktion === 'verkauft' ? form.fehler : ''}
		/>
		<div class="button-reihe">
			<button type="button" class="btn btn-sekundaer" onclick={() => (verkaufOffen = false)}>
				Abbrechen
			</button>
			<button class="btn btn-primaer" disabled={sendet}>Bestätigen</button>
		</div>
	</form>
</Dialog>

<Dialog bind:offen={loeschenOffen} titel="Werk löschen?">
	<form method="POST" action="?/loeschen" use:enhance={absenden} class="dialog-form">
		<p>«{werk.titel}» wird endgültig aus deinem Werkverzeichnis entfernt.</p>
		{#if form?.aktion === 'loeschen'}<Meldung art="fehler">{form.fehler}</Meldung>{/if}
		<div class="button-reihe">
			<button type="button" class="btn btn-sekundaer" onclick={() => (loeschenOffen = false)}>
				Abbrechen
			</button>
			<button class="btn btn-gefahr" disabled={sendet}>Löschen</button>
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
	.loeschen {
		background: none;
		border: none;
		color: var(--rot);
		font-size: 14px;
		padding: 8px;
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
