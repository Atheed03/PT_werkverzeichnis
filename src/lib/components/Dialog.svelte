<script>
	/**
	 * Modal dialog based on the native <dialog> element.
	 * @type {{ offen: boolean, titel: string, children: import('svelte').Snippet }}
	 */
	let { offen = $bindable(false), titel, children } = $props();

	/** @type {HTMLDialogElement | undefined} */
	let dialog = $state();
	const id = $props.id();

	$effect(() => {
		if (!dialog) return;
		if (offen && !dialog.open) dialog.showModal();
		if (!offen && dialog.open) dialog.close();
	});
</script>

<dialog bind:this={dialog} aria-labelledby={id} onclose={() => (offen = false)}>
	<h2 {id}>{titel}</h2>
	{@render children()}
</dialog>

<style>
	dialog {
		width: min(354px, calc(100vw - 48px));
		border: none;
		border-radius: 16px;
		padding: 24px;
		color: var(--text);
		background: var(--flaeche);
	}
	dialog::backdrop {
		background: rgb(20 20 18 / 0.5);
	}
	h2 {
		font-size: 20px;
		font-weight: 600;
		margin-bottom: 12px;
	}
</style>
