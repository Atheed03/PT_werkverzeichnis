import { redirect } from '@sveltejs/kit';
import {
	listeWerke,
	zaehleWerke,
	ladeEinstellungen,
	ladeBeispieldaten
} from '#lib/server/werke.js';
import { benutzerId } from '#lib/server/benutzer.js';
import { holeMeldung, setzeMeldung } from '#lib/server/meldung.js';

import { STATUS } from '#lib/validierung.js';

const FILTER = STATUS;

/** @type {import('./$types').PageServerLoad} */
export async function load({ url, locals, cookies }) {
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
		meldung: holeMeldung(cookies)
	};
}

/** @type {import('./$types').Actions} */
export const actions = {
	beispieldaten: async ({ locals, cookies }) => {
		await ladeBeispieldaten(benutzerId(locals));
		setzeMeldung(cookies, { art: 'beispieldaten' });
		redirect(303, '/');
	}
};
