<script>
	import { t } from '#lib/i18n/index.js';
	/**
	 * `dekorativ`: the title is shown right next to the picture (e.g. in a card link),
	 * so screen readers skip the picture instead of reading the title twice.
	 * @type {{ titel: string, bildId?: string | null, hoehe?: string, verkauft?: boolean, lazy?: boolean, dekorativ?: boolean }}
	 */
	let {
		titel,
		bildId = null,
		hoehe = '120px',
		verkauft = false,
		lazy = true,
		dekorativ = false
	} = $props();
	const initiale = $derived(titel.trim().charAt(0).toUpperCase());
</script>

{#if bildId}
	<img
		class="bild"
		class:verkauft
		style:height={hoehe}
		src="/bilder/{bildId}"
		alt={dekorativ ? '' : t('foto.alt', { titel })}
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
