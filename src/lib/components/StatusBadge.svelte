<script>
	import { t } from '#lib/i18n/index.js';
	/** @type {{ status: import('#lib/server/werke.js').Status }} */
	let { status } = $props();
</script>

<span class="badge {status}">{t(`status.${status}`)}</span>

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
	.reserviert {
		background: var(--orange-hell);
		color: var(--orange);
	}
	.geplant {
		background: var(--akzent-hell);
		color: var(--akzent-dunkel);
	}
</style>
