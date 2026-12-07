<script>
	import { t } from '#lib/i18n/index.js';
	import WerkFormular from '#lib/components/WerkFormular.svelte';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();
</script>

<svelte:head><title>{t('app.titel', { seite: t('formular.neu') })}</title></svelte:head>

<WerkFormular
	modus="neu"
	vorlage={data.vorlage}
	einstellungen={data.einstellungen}
	vergleich={data.vergleich}
	{form}
	abbrechen="/"
/>
