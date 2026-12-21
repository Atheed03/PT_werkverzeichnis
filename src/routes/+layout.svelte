<script>
	import { t } from '#lib/i18n/index.js';
	import '@fontsource-variable/inter';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import BottomNav from '#lib/components/BottomNav.svelte';

	/** @type {import('./$types').LayoutProps} */
	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{t('app.name')}</title>
	<meta name="description" content={t('app.beschreibung')} />
</svelte:head>

<div class="app">
	<main>
		{@render children()}
	</main>
	{#if data.user}<BottomNav />{/if}
</div>

<style>
	.app {
		position: relative;
		max-width: 480px;
		min-height: 100dvh;
		margin: 0 auto;
		background: var(--flaeche);
		box-shadow: 0 0 0 1px var(--rand-hell);
	}
</style>
