import { redirect } from '@sveltejs/kit';
import {
	listeWerke,
	zaehleWerke,
	ladeEinstellungen,
	ladeBeispieldaten
} from '#lib/server/werke.js';
import { benutzerId } from '#lib/server/benutzer.js';

const FILTER = /** @type {const} */ (['verfuegbar', 'verkauft']);

/** @type {import('./$types').PageServerLoad} */
export async function load({ url, locals }) {
	const userId = benutzerId(locals);
	const param = url.searchParams.get('status');
	const status = FILTER.find((f) => f === param) ?? null;
	const [werke, anzahl, einstellungen] = await Promise.all([
		listeWerke(userId, status),
		zaehleWerke(userId),
		ladeEinstellungen(userId)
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

/** @type {import('./$types').Actions} */
export const actions = {
	beispieldaten: async ({ locals }) => {
		await ladeBeispieldaten(benutzerId(locals));
		redirect(303, '/?meldung=beispieldaten');
	}
};
