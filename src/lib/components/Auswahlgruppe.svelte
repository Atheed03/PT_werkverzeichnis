<script>
	/**
	 * Segmented control based on radio buttons (keyboard accessible).
	 * @type {{
	 *   label: string,
	 *   name: string,
	 *   value: string,
	 *   optionen: Array<{ wert: string, label: string }>,
	 *   onchange?: (wert: string) => void
	 * }}
	 */
	let { label, name, value = $bindable(), optionen, onchange } = $props();
	const id = $props.id();
</script>

<fieldset class="gruppe">
	<legend id="{id}-l">{label}</legend>
	<div class="optionen">
		{#each optionen as o (o.wert)}
			<label class:aktiv={value === o.wert}>
				<input
					type="radio"
					{name}
					value={o.wert}
					bind:group={value}
					onchange={() => onchange?.(o.wert)}
				/>
				{o.label}
			</label>
		{/each}
	</div>
</fieldset>

<style>
	.gruppe {
		border: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	legend {
		font-size: 13px;
		font-weight: 500;
		padding: 0;
		margin-bottom: 6px;
	}
	.optionen {
		display: grid;
		grid-auto-columns: 1fr;
		grid-auto-flow: column;
		gap: 4px;
		padding: 4px;
		border-radius: 12px;
		background: var(--grau-hell);
	}
	label {
		height: 40px;
		display: grid;
		place-items: center;
		border-radius: 9px;
		font-size: 14px;
		color: var(--text-sekundaer);
		cursor: pointer;
	}
	label.aktiv {
		background: var(--flaeche);
		color: var(--text);
		font-weight: 600;
		box-shadow: 0 1px 2px rgb(0 0 0 / 0.12);
	}
	label:has(input:focus-visible) {
		outline: 3px solid color-mix(in srgb, var(--akzent) 40%, transparent);
	}
	input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}
</style>
