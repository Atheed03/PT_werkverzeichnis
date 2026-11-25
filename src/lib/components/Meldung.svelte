<script>
	/** @type {{ art?: 'erfolg' | 'fehler', children: import('svelte').Snippet }} */
	let { art = 'erfolg', children } = $props();
</script>

<div class="meldung {art}" role={art === 'fehler' ? 'alert' : 'status'}>
	<span aria-hidden="true">{art === 'erfolg' ? '✓' : '!'}</span>
	<p>{@render children()}</p>
</div>

<style>
	.meldung {
		display: flex;
		gap: 8px;
		align-items: flex-start;
		padding: 12px 14px;
		border-radius: 10px;
		font-size: 14px;
	}
	.erfolg {
		background: var(--gruen-hell);
		color: var(--gruen);
	}
	.fehler {
		background: var(--rot-hell);
		color: var(--rot);
	}
	span {
		font-weight: 700;
	}
</style>
