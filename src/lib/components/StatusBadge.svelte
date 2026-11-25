<script>
	/** @type {{ status: 'verfuegbar' | 'verkauft' }} */
	let { status } = $props();
</script>

<span class="badge {status}">{status === 'verkauft' ? 'Verkauft' : 'Verfügbar'}</span>

<style>
	.badge {
		display: inline-block;
		padding: 3px 9px;
		border-radius: 999px;
		font-size: 12px;
		font-weight: 500;
		white-space: nowrap;
	}
	.verfuegbar {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.verkauft {
		background: var(--grau-hell);
		color: var(--text-sekundaer);
	}
</style>
