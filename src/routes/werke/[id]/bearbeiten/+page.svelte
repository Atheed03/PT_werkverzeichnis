<script>
	import WerkFormular from '#lib/components/WerkFormular.svelte';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();
</script>

<svelte:head><title>{data.werk.titel} bearbeiten · Werkverzeichnis</title></svelte:head>

<WerkFormular
	modus="bearbeiten"
	werk={data.werk}
	einstellungen={data.einstellungen}
	vergleich={data.vergleich}
	{form}
	abbrechen="/werke/{data.werk.id}"
/>
