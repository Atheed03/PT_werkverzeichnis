<script>
	import { t } from '#lib/i18n/index.js';
	import { page } from '$app/state';
	import Kopf from '#lib/components/Kopf.svelte';
</script>

<Kopf
	titel={t(page.status === 404 ? 'fehlerseite.nicht_gefunden' : 'fehlerseite.fehler')}
	zurueck="/"
/>

<div class="inhalt">
	<p>{t(page.error?.message ?? 'fehlerseite.allgemein')}</p>
	<a class="btn btn-primaer" href="/">{t('fehlerseite.zur_uebersicht')}</a>
</div>
