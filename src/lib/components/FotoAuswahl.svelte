<script>
	import { t } from '#lib/i18n/index.js';
	import { onDestroy } from 'svelte';
	import { zielGroesse, BILD_TYPEN } from '#lib/bild.js';

	/** @type {{ bildId?: string | null, fehler?: string }} */
	let { bildId = null, fehler = '' } = $props();

	const id = $props.id();
	/** @type {HTMLInputElement | undefined} */
	let input = $state();
	let vorschau = $state('');
	let entfernt = $state(false);
	let verarbeitet = $state(false);
	let lokalerFehler = $state('');

	const anzeige = $derived(vorschau || (!entfernt && bildId ? `/bilder/${bildId}` : ''));

	/**
	 * Downscales the photo in the browser (max. 1600 px, JPEG) before upload.
	 * Phone photos often have 5–10 MB, afterwards usually 200–400 KB.
	 * @param {File} datei
	 * @returns {Promise<File>}
	 */
	async function verkleinern(datei) {
		const bitmap = await createImageBitmap(datei);
		const { breite, hoehe } = zielGroesse(bitmap.width, bitmap.height);
		const canvas = document.createElement('canvas');
		canvas.width = breite;
		canvas.height = hoehe;
		canvas.getContext('2d')?.drawImage(bitmap, 0, 0, breite, hoehe);
		bitmap.close();
		const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
		if (!blob) return datei;
		const name = datei.name.replace(/\.\w+$/, '') + '.jpg';
		return new File([/** @type {Blob} */ (blob)], name, { type: 'image/jpeg' });
	}

	/** @param {Event & { currentTarget: HTMLInputElement }} e */
	async function gewaehlt(e) {
		// keep a reference: currentTarget is null after the first await
		const feld = e.currentTarget;
		const datei = feld.files?.[0];
		lokalerFehler = '';
		if (!datei) return;
		if (!BILD_TYPEN.includes(datei.type)) {
			lokalerFehler = 'f.bild_format';
			feld.value = '';
			return;
		}
		verarbeitet = true;
		try {
			const klein = await verkleinern(datei);
			// replace the selected file with the smaller version, the form uploads this one
			const transfer = new DataTransfer();
			transfer.items.add(klein);
			feld.files = transfer.files;
			zeige(klein);
		} catch {
			zeige(datei);
		} finally {
			verarbeitet = false;
		}
	}

	/** @param {File} datei */
	function zeige(datei) {
		if (vorschau) URL.revokeObjectURL(vorschau);
		vorschau = URL.createObjectURL(datei);
		entfernt = false;
	}

	function entfernen() {
		if (vorschau) URL.revokeObjectURL(vorschau);
		vorschau = '';
		entfernt = true;
		if (input) input.value = '';
	}

	onDestroy(() => vorschau && URL.revokeObjectURL(vorschau));
</script>

<div class="foto-feld">
	<span class="label" id="{id}-label">{t('foto.label')} <small>{t('allg.optional')}</small></span>
	{#if anzeige}
		<div class="vorschau">
			<img src={anzeige} alt={t('foto.vorschau')} />
			<div class="aktionen">
				<label for={id} class="mini">{t('foto.aendern')}</label>
				<button type="button" class="mini" onclick={entfernen}>{t('foto.entfernen')}</button>
			</div>
		</div>
	{:else}
		<label for={id} class="waehlen" class:fehlerhaft={!!(fehler || lokalerFehler)}>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
			</svg>
			<span>{t(verarbeitet ? 'foto.vorbereiten' : 'foto.waehlen')}</span>
		</label>
	{/if}
	<input
		bind:this={input}
		{id}
		class="visually-hidden"
		type="file"
		name="bild"
		accept={BILD_TYPEN.join(',')}
		aria-labelledby="{id}-label"
		onchange={gewaehlt}
	/>
	<input type="hidden" name="bildEntfernen" value={entfernt ? '1' : ''} />
	{#if fehler || lokalerFehler}<p class="fehler" role="alert">{t(lokalerFehler || fehler)}</p>{/if}
</div>

<style>
	.foto-feld {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.label {
		font-size: 13px;
		font-weight: 500;
	}
	small {
		font-weight: 400;
		color: var(--text-grau);
	}
	.waehlen {
		height: 140px;
		border: 1.5px dashed var(--rand);
		border-radius: var(--radius);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
		color: var(--text-grau);
		font-size: 14px;
		cursor: pointer;
	}
	.waehlen:hover {
		border-color: var(--akzent);
		color: var(--akzent);
	}
	.waehlen.fehlerhaft {
		border-color: var(--rot);
	}
	svg {
		width: 28px;
		height: 28px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
	}
	.vorschau {
		position: relative;
	}
	img {
		display: block;
		width: 100%;
		height: 200px;
		object-fit: cover;
		border-radius: var(--radius);
		background: var(--bild);
	}
	.aktionen {
		position: absolute;
		right: 8px;
		bottom: 8px;
		display: flex;
		gap: 6px;
	}
	.mini {
		height: 34px;
		padding: 0 12px;
		border-radius: 999px;
		border: none;
		background: rgb(255 255 255 / 0.92);
		color: #1a1a1a;
		font-size: 13px;
		font-weight: 600;
		display: inline-flex;
		align-items: center;
		cursor: pointer;
	}
	input:focus-visible + input,
	.foto-feld:focus-within .waehlen {
		outline: 3px solid color-mix(in srgb, var(--akzent) 40%, transparent);
		outline-offset: 2px;
	}
	.fehler {
		font-size: 12px;
		color: var(--rot);
	}
</style>
