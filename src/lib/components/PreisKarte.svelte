<script>
	import { t } from '#lib/i18n/index.js';
	/** @type {{ label?: string, betrag: string }} */
	let { label, betrag } = $props();
</script>

<div class="preiskarte" aria-live="polite">
	<p class="label">{label ?? t('preis.empfohlen')}</p>
	<p class="betrag">{betrag}</p>
</div>

<style>
	.preiskarte {
		background: var(--akzent-hell);
		border-radius: var(--radius);
		padding: 14px 18px;
	}
	.label {
		font-size: 14px;
		color: var(--akzent-dunkel);
	}
	.betrag {
		font-size: 34px;
		font-weight: 600;
		letter-spacing: -0.5px;
		font-variant-numeric: tabular-nums;
	}
</style>
