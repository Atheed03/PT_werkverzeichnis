<script>
	/** @type {{ titel: string, hoehe?: string, verkauft?: boolean }} */
	let { titel, hoehe = '120px', verkauft = false } = $props();
	const initiale = $derived(titel.trim().charAt(0).toUpperCase());
</script>

<div class="bild" class:verkauft style:height={hoehe} aria-hidden="true">
	<span>{initiale}</span>
</div>

<style>
	.bild {
		display: grid;
		place-items: center;
		background: var(--bild);
		border-radius: 10px;
		color: #b9b9b3;
		font-size: 32px;
		font-weight: 600;
	}
	.verkauft {
		opacity: 0.6;
	}
</style>
