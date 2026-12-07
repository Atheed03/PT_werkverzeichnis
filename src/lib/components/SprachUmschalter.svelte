<script>
	import { page } from '$app/state';
	import { t, sprache } from '#lib/i18n/index.js';

	/** Compact DE | EN switch (used on the sign-in pages). */
	const optionen = [
		{ wert: 'de', label: 'DE', name: 'Deutsch' },
		{ wert: 'en', label: 'EN', name: 'English' }
	];
</script>

<form method="POST" action="/sprache" class="umschalter" aria-label={t('einstellungen.sprache')}>
	<input type="hidden" name="zurueck" value={page.url.pathname + page.url.search} />
	{#each optionen as o (o.wert)}
		<button
			name="sprache"
			value={o.wert}
			lang={o.wert}
			aria-label={o.name}
			aria-pressed={sprache() === o.wert}
			class:aktiv={sprache() === o.wert}
		>
			{o.label}
		</button>
	{/each}
</form>

<style>
	.umschalter {
		display: inline-flex;
		gap: 2px;
		padding: 3px;
		border-radius: 999px;
		background: var(--grau-hell);
	}
	button {
		border: none;
		background: none;
		height: 28px;
		min-width: 40px;
		border-radius: 999px;
		font-size: 13px;
		font-weight: 600;
		color: var(--text-grau);
		cursor: pointer;
	}
	button.aktiv {
		background: var(--flaeche);
		color: var(--text);
	}
</style>
