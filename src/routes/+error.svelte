<script>
	import { page } from '$app/state';
	import Kopf from '#lib/components/Kopf.svelte';
</script>

<Kopf titel={page.status === 404 ? 'Nicht gefunden' : 'Fehler'} zurueck="/" />

<div class="inhalt">
	<p>{page.error?.message ?? 'Etwas ist schiefgelaufen.'}</p>
	<a class="btn btn-primaer" href="/">Zur Werkübersicht</a>
</div>
