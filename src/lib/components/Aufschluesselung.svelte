<script>
	import { t, sprache } from '#lib/i18n/index.js';
	import { formatBetrag } from '#lib/preis.js';

	/**
	 * @type {{ breite: number, hoehe: number, faktor: number, ergebnis: import('#lib/preis.js').PreisErgebnis, waehrung: string }}
	 */
	let { breite, hoehe, faktor, ergebnis, waehrung } = $props();
</script>

<dl class="aufschluesselung">
	<div>
		<dt>{t('preis.groesse', { breite: breite || 0, hoehe: hoehe || 0, faktor })}</dt>
		<dd>{formatBetrag(ergebnis.groesse, waehrung, sprache())}</dd>
	</div>
	<div>
		<dt>{t('preis.material')}</dt>
		<dd>{formatBetrag(ergebnis.material, waehrung, sprache())}</dd>
	</div>
	<div class="total">
		<dt>
			{t(
				ergebnis.total !== ergebnis.groesse + ergebnis.material
					? 'preis.total_gerundet'
					: 'preis.total'
			)}
		</dt>
		<dd>{formatBetrag(ergebnis.total, waehrung, sprache())}</dd>
	</div>
	{#if ergebnis.versand > 0}
		<div>
			<dt>{t('preis.versand')}</dt>
			<dd>{formatBetrag(ergebnis.versand, waehrung, sprache())}</dd>
		</div>
		<div class="total">
			<dt>{t('preis.mit_versand')}</dt>
			<dd>{formatBetrag(ergebnis.mitVersand, waehrung, sprache())}</dd>
		</div>
	{/if}
</dl>

<style>
	dl {
		margin: 0;
		padding: 14px 16px;
		border: 1px solid var(--rand-hell);
		border-radius: var(--radius);
		display: flex;
		flex-direction: column;
		gap: 8px;
		font-size: 14px;
	}
	div {
		display: flex;
		justify-content: space-between;
		gap: 12px;
	}
	dt {
		color: var(--text-grau);
	}
	dd {
		margin: 0;
		font-variant-numeric: tabular-nums;
	}
	.total dt,
	.total dd {
		color: var(--text);
		font-weight: 600;
	}
</style>
