<script>
	import { t } from '#lib/i18n/index.js';
	import WerkFormular from '#lib/components/WerkFormular.svelte';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();
</script>

<svelte:head>
	<title>{t('app.titel', { seite: `${data.werk.titel} – ${t('formular.bearbeiten')}` })}</title>
</svelte:head>

<WerkFormular
	modus="bearbeiten"
	werk={data.werk}
	einstellungen={data.einstellungen}
	vergleich={data.vergleich}
	{form}
	abbrechen="/werke/{data.werk.id}"
/>
