<script>
	import { t } from '#lib/i18n/index.js';
	import { FAKTOR_MIN, FAKTOR_MAX, faktorStufe } from '#lib/preis.js';

	/** @type {{ value: number, name?: string, label?: string, fehler?: string }} */
	let { value = $bindable(), name = 'faktor', label, fehler = '' } = $props();
	const id = $props.id();
	const prozent = $derived(((value - FAKTOR_MIN) / (FAKTOR_MAX - FAKTOR_MIN)) * 100);
</script>

<div class="faktor">
	<div class="kopf">
		<label for={id}>{label ?? t('faktor.kuenstlerfaktor')}</label>
		<output for={id}>{value.toFixed(1)} <small>· {t(faktorStufe(value))}</small></output>
	</div>
	<input
		{id}
		{name}
		type="range"
		min={FAKTOR_MIN}
		max={FAKTOR_MAX}
		step="0.5"
		bind:value
		aria-describedby="{id}-hinweis"
		style:--prozent="{prozent}%"
	/>
	<div class="skala" aria-hidden="true">
		<span>{FAKTOR_MIN} · {t('stufe.einstieg')}</span><span>
			{FAKTOR_MAX} · {t('stufe.etabliert')}
		</span>
	</div>
	<p class="hinweis" id="{id}-hinweis">{t('faktor.hinweis')}</p>
	{#if fehler}<p class="fehler">{t(fehler)}</p>{/if}
</div>

<style>
	.faktor {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.kopf {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}
	label {
		font-size: 15px;
	}
	output {
		font-size: 15px;
		font-weight: 600;
	}
	small {
		font-weight: 400;
		color: var(--text-grau);
		font-size: 12px;
	}
	input {
		appearance: none;
		width: 100%;
		height: 44px;
		background: transparent;
		margin: 0;
		cursor: pointer;
	}
	input::-webkit-slider-runnable-track {
		height: 4px;
		border-radius: 2px;
		background: linear-gradient(
			to right,
			var(--akzent) var(--prozent),
			var(--schiene) var(--prozent)
		);
	}
	input::-moz-range-track {
		height: 4px;
		border-radius: 2px;
		background: linear-gradient(
			to right,
			var(--akzent) var(--prozent),
			var(--schiene) var(--prozent)
		);
	}
	input::-webkit-slider-thumb {
		appearance: none;
		width: 24px;
		height: 24px;
		margin-top: -10px;
		border-radius: 50%;
		background: var(--flaeche);
		border: 2px solid var(--akzent);
	}
	input::-moz-range-thumb {
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: var(--flaeche);
		border: 2px solid var(--akzent);
	}
	.skala {
		display: flex;
		justify-content: space-between;
		font-size: 12px;
		color: var(--text-grau);
	}
	.hinweis {
		font-size: 13px;
		line-height: 1.4;
		color: var(--text-grau);
	}
	.fehler {
		font-size: 12px;
		color: var(--rot);
	}
</style>
