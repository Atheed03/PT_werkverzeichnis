<script>
	import { t } from '#lib/i18n/index.js';
	import SprachUmschalter from './SprachUmschalter.svelte';
	/** @type {{ titel: string, untertitel: string, children: import('svelte').Snippet, fuss?: import('svelte').Snippet }} */
	let { titel, untertitel, children, fuss } = $props();
</script>

<div class="auth">
	<div class="marke">
		<div class="logo" aria-hidden="true">
			<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5" /></svg>
		</div>
		<p>{t('app.name')}</p>
		<div class="sprache"><SprachUmschalter /></div>
	</div>
	<h1>{titel}</h1>
	<p class="untertitel">{untertitel}</p>
	{@render children()}
	{#if fuss}<div class="fuss">{@render fuss()}</div>{/if}
</div>

<style>
	.auth {
		padding: 64px var(--seitenrand) 40px;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.marke {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 32px;
		font-weight: 600;
	}
	.sprache {
		margin-left: auto;
	}
	.logo {
		width: 40px;
		height: 40px;
		border-radius: 12px;
		background: var(--akzent-hell);
		color: var(--akzent);
		display: grid;
		place-items: center;
	}
	.logo svg {
		width: 22px;
		height: 22px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.7;
		stroke-linejoin: round;
	}
	h1 {
		font-size: 28px;
		font-weight: 600;
	}
	.untertitel {
		color: var(--text-grau);
		font-size: 15px;
		margin-bottom: 20px;
	}
	.fuss {
		margin-top: 20px;
		text-align: center;
		font-size: 14px;
		color: var(--text-grau);
	}
	.fuss :global(a) {
		color: var(--akzent);
		font-weight: 600;
	}
</style>
