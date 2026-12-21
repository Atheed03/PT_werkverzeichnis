import { error, fail, redirect } from '@sveltejs/kit';
import { ladeWerk, setzeStatus, loescheWerk, ladeEinstellungen } from '#lib/server/werke.js';
import { validiereVerkaufsdatum } from '#lib/validierung.js';
import { benutzerId } from '#lib/server/benutzer.js';
import { setzeMeldung } from '#lib/server/meldung.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params, url, locals }) {
	const userId = benutzerId(locals);
	const [werk, einstellungen] = await Promise.all([
		ladeWerk(userId, params.id),
		ladeEinstellungen(userId)
	]);
	if (!werk) error(404, 'f.werk_nicht_gefunden');
	return { werk, waehrung: einstellungen.waehrung, meldung: url.searchParams.get('meldung') };
}

/** @type {import('./$types').Actions} */
export const actions = {
	verkauft: async ({ request, params, locals, cookies }) => {
		const userId = benutzerId(locals);
		const daten = await request.formData();
		const { datum, fehler } = validiereVerkaufsdatum(daten.get('verkauftAm'));
		if (fehler) return fail(400, { aktion: 'verkauft', fehler });

		const werk = await ladeWerk(userId, params.id);
		if (!werk) error(404, 'f.werk_nicht_gefunden');
		await setzeStatus(userId, params.id, 'verkauft', datum);
		setzeMeldung(cookies, { art: 'verkauft', titel: werk.titel, id: werk.id, vorher: werk.status });
		redirect(303, '/');
	},

	verfuegbar: async ({ params, locals }) => {
		if (!(await setzeStatus(benutzerId(locals), params.id, 'verfuegbar')))
			error(404, 'f.werk_nicht_gefunden');
		redirect(303, `/werke/${params.id}?meldung=verfuegbar`);
	},

	// "undo" in the message after a sale: back to the status before, then to the overview
	rueckgaengig: async ({ params, locals, cookies }) => {
		const userId = benutzerId(locals);
		const vorher = 'verfuegbar';
		const werk = await ladeWerk(userId, params.id);
		if (!werk || !(await setzeStatus(userId, params.id, vorher)))
			error(404, 'f.werk_nicht_gefunden');
		setzeMeldung(cookies, { art: 'rueckgaengig', titel: werk.titel });
		redirect(303, '/');
	},

	loeschen: async ({ params, locals, cookies }) => {
		const userId = benutzerId(locals);
		const werk = await ladeWerk(userId, params.id);
		if (!werk) error(404, 'f.werk_nicht_gefunden');
		if (!(await loescheWerk(userId, params.id)))
			return fail(500, { aktion: 'loeschen', fehler: 'f.loeschen' });
		setzeMeldung(cookies, { art: 'geloescht', titel: werk.titel });
		redirect(303, '/');
	}
};
