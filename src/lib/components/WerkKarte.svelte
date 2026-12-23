<script>
	import { sprache, technikName, t } from '#lib/i18n/index.js';
	import StatusBadge from './StatusBadge.svelte';
	import WerkBild from './WerkBild.svelte';
	import { formatBetrag } from '#lib/preis.js';

	/** @type {{ werk: import('#lib/server/werke.js').Werk, waehrung: string }} */
	let { werk, waehrung } = $props();
</script>

<a class="karte" href="/werke/{werk.id}">
	<WerkBild
		titel={werk.titel}
		bildId={werk.bildId}
		verkauft={werk.status === 'verkauft'}
		dekorativ
	/>
	<div class="info">
		<h2>{werk.titel}</h2>
		<p class="masse">
			{werk.technik ? technikName(werk.technik) + ' · ' : ''}{t('allg.cm', {
				breite: werk.breite,
				hoehe: werk.hoehe
			})}
		</p>
		<div class="fuss">
			<span class="preis">{formatBetrag(werk.preis, waehrung, sprache())}</span>
			<StatusBadge status={werk.status} />
		</div>
	</div>
</a>

<style>
	.karte {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 6px;
		border: 1px solid var(--rand-hell);
		border-radius: var(--radius);
		text-decoration: none;
		color: inherit;
		background: var(--flaeche);
		transition: border-color 0.15s;
	}
	.karte:hover {
		border-color: var(--rand);
	}
	.info {
		padding: 0 4px 4px;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	h2 {
		font-size: 14px;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.masse {
		font-size: 12px;
		color: var(--text-grau);
	}
	.fuss {
		margin-top: 4px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 4px;
		flex-wrap: wrap;
	}
	.preis {
		font-size: 13px;
		font-weight: 500;
	}
</style>
