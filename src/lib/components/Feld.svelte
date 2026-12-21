<script>
	import { t } from '#lib/i18n/index.js';
	/**
	 * @type {{
	 *   label: string,
	 *   name: string,
	 *   value?: string | number | null,
	 *   fehler?: string,
	 *   hinweis?: string,
	 *   pflicht?: boolean,
	 *   type?: string,
	 *   inputmode?: 'text' | 'decimal' | 'numeric' | 'none',
	 *   optionen?: Array<string | { wert: string | number, label: string }>,
	 *   placeholder?: string,
	 *   max?: string,
	 *   autofocus?: boolean,
	 *   autocomplete?: import('svelte/elements').FullAutoFill
	 * }}
	 */
	let {
		label,
		name,
		value = $bindable(''),
		fehler = '',
		hinweis = '',
		pflicht = false,
		type = 'text',
		inputmode = 'text',
		optionen,
		placeholder = '',
		max,
		autofocus = false,
		autocomplete
	} = $props();

	const id = $props.id();
</script>

<div class="feld" class:fehlerhaft={!!fehler}>
	<label for={id}>
		{label}{#if pflicht}<span aria-hidden="true">*</span>{/if}
	</label>
	{#if optionen}
		<select
			{id}
			{name}
			bind:value
			aria-invalid={!!fehler}
			aria-describedby={fehler ? `${id}-f` : undefined}
		>
			{#each optionen as o (typeof o === 'string' ? o : o.wert)}
				{#if typeof o === 'string'}
					<option value={o}>{o}</option>
				{:else}
					<option value={o.wert}>{o.label}</option>
				{/if}
			{/each}
		</select>
	{:else}
		<!-- svelte-ignore a11y_autofocus -->
		<input
			{id}
			{name}
			{type}
			{inputmode}
			{placeholder}
			{max}
			{autofocus}
			{autocomplete}
			bind:value
			required={pflicht}
			aria-invalid={!!fehler}
			aria-describedby={fehler ? `${id}-f` : hinweis ? `${id}-h` : undefined}
		/>
	{/if}
	{#if fehler}
		<p class="fehler" id="{id}-f">{t(fehler)}</p>
	{:else if hinweis}
		<p class="hinweis" id="{id}-h">{hinweis}</p>
	{/if}
</div>

<style>
	.feld {
		display: flex;
		flex-direction: column;
		gap: 6px;
		min-width: 0;
	}
	label {
		font-size: 13px;
		font-weight: 500;
	}
	input,
	select {
		height: 48px;
		width: 100%;
		padding: 0 14px;
		border: 1px solid var(--rand);
		border-radius: 10px;
		background: var(--flaeche);
		/* at least 16 px, otherwise iOS Safari zooms in when the field is tapped */
		font-size: 16px;
	}
	select {
		appearance: none;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235f5f5f' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
		background-repeat: no-repeat;
		background-position: right 12px center;
		background-size: 18px;
	}
	input:focus,
	select:focus {
		border-color: var(--akzent);
	}
	.fehlerhaft input,
	.fehlerhaft select {
		border-color: var(--rot);
		background: var(--rot-hell);
	}
	.fehler {
		font-size: 12px;
		color: var(--rot);
	}
	.hinweis {
		font-size: 12px;
		color: var(--text-grau);
	}
</style>
