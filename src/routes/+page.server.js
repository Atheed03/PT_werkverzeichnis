import { listeWerke, zaehleWerke, ladeEinstellungen } from '#lib/server/werke.js';

const FILTER = /** @type {const} */ (['verfuegbar', 'verkauft']);

/** @type {import('./$types').PageServerLoad} */
export async function load({ url }) {
	const param = url.searchParams.get('status');
	const status = FILTER.find((f) => f === param) ?? null;
	const [werke, anzahl, einstellungen] = await Promise.all([
		listeWerke(status),
		zaehleWerke(),
		ladeEinstellungen()
	]);
	return {
		werke,
		anzahl,
		status,
		waehrung: einstellungen.waehrung,
		meldung: url.searchParams.get('meldung'),
		titel: url.searchParams.get('titel')
	};
}
