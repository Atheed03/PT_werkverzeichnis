<script>
	import { t } from '#lib/i18n/index.js';
	/** @type {{ titel: string, bildId?: string | null, hoehe?: string, verkauft?: boolean, lazy?: boolean }} */
	let { titel, bildId = null, hoehe = '120px', verkauft = false, lazy = true } = $props();
	const initiale = $derived(titel.trim().charAt(0).toUpperCase());
</script>

{#if bildId}
	<img
		class="bild"
		class:verkauft
		style:height={hoehe}
		src="/bilder/{bildId}"
		alt={t('foto.alt', { titel })}
		loading={lazy ? 'lazy' : 'eager'}
		decoding="async"
	/>
{:else}
	<div class="bild platzhalter" class:verkauft style:height={hoehe} aria-hidden="true">
		<span>{initiale}</span>
	</div>
{/if}

<style>
	.bild {
		display: block;
		width: 100%;
		background: var(--bild);
		border-radius: 10px;
		object-fit: cover;
	}
	.platzhalter {
		display: grid;
		place-items: center;
		color: var(--platzhalter);
		font-size: 32px;
		font-weight: 600;
	}
	.verkauft {
		opacity: 0.6;
	}
</style>
