<script>
	import WerkFormular from '#lib/components/WerkFormular.svelte';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();
</script>

<svelte:head><title>Neues Werk · Werkverzeichnis</title></svelte:head>

<WerkFormular
	modus="neu"
	vorlage={data.vorlage}
	einstellungen={data.einstellungen}
	vergleich={data.vergleich}
	{form}
	abbrechen="/"
/>
