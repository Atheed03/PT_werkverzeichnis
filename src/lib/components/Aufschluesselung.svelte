<script>
	import { formatBetrag } from '#lib/preis.js';

	/**
	 * @type {{ breite: number, hoehe: number, faktor: number, ergebnis: import('#lib/preis.js').PreisErgebnis, waehrung: string }}
	 */
	let { breite, hoehe, faktor, ergebnis, waehrung } = $props();
</script>

<dl class="aufschluesselung">
	<div>
		<dt>Grösse ({breite || 0} + {hoehe || 0}) × {faktor}</dt>
		<dd>{formatBetrag(ergebnis.groesse, waehrung)}</dd>
	</div>
	<div>
		<dt>Material und Rahmen</dt>
		<dd>{formatBetrag(ergebnis.material, waehrung)}</dd>
	</div>
	<div class="total">
		<dt>Total{ergebnis.total !== ergebnis.groesse + ergebnis.material ? ' (gerundet)' : ''}</dt>
		<dd>{formatBetrag(ergebnis.total, waehrung)}</dd>
	</div>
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
