<script>
	import { t } from '#lib/i18n/index.js';
	/**
	 * @type {{
	 *   titel: string,
	 *   untertitel?: string,
	 *   zurueck?: string,
	 *   onzurueck?: () => void,
	 *   gross?: boolean,
	 *   aktion?: import('svelte').Snippet
	 * }}
	 */
	let { titel, untertitel = '', zurueck = '', onzurueck, gross = false, aktion } = $props();
</script>

<header class:gross>
	{#if onzurueck}
		<button type="button" class="zurueck" onclick={onzurueck} aria-label={t('allg.zurueck')}>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
		</button>
	{:else if zurueck}
		<a class="zurueck" href={zurueck} aria-label={t('allg.zurueck')}>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
		</a>
	{/if}
	<div class="text">
		<h1>{titel}</h1>
		{#if untertitel}<p>{untertitel}</p>{/if}
	</div>
	{#if aktion}<div class="aktion">{@render aktion()}</div>{/if}
</header>

<style>
	header {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 44px var(--seitenrand) 16px;
		border-bottom: 1px solid var(--rand-hell);
		background: var(--flaeche);
	}
	header.gross {
		border-bottom: none;
		padding-bottom: 4px;
	}
	.text {
		flex: 1;
		min-width: 0;
	}
	h1 {
		font-size: 20px;
		font-weight: 600;
	}
	.gross h1 {
		font-size: 28px;
	}
	p {
		margin-top: 2px;
		font-size: 13px;
		color: var(--text-grau);
	}
	.gross p {
		font-size: 14px;
	}
	.zurueck {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		margin-left: -12px;
		border-radius: 50%;
		border: none;
		background: none;
		padding: 0;
		cursor: pointer;
		color: var(--text);
	}
	.zurueck:hover {
		background: var(--flaeche-hover);
	}
	svg {
		width: 22px;
		height: 22px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
