import { error, fail, redirect } from '@sveltejs/kit';
import { validiereWerk } from '#lib/validierung.js';
import { ladeWerk, aktualisiereWerk, listeWerke, ladeEinstellungen } from '#lib/server/werke.js';
import { benutzerId } from '#lib/server/benutzer.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params, locals }) {
	const userId = benutzerId(locals);
	const [werk, einstellungen, vergleich] = await Promise.all([
		ladeWerk(userId, params.id),
		ladeEinstellungen(userId),
		listeWerke(userId)
	]);
	if (!werk) error(404, 'Dieses Werk gibt es nicht (mehr).');
	return { werk, einstellungen, vergleich };
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, params, locals }) => {
		const { werte, fehler, ok } = validiereWerk(await request.formData());
		if (!ok) return fail(400, { werte, fehler });

		let gefunden;
		try {
			gefunden = await aktualisiereWerk(benutzerId(locals), params.id, werte);
		} catch (e) {
			console.error(e);
			return fail(500, {
				werte,
				fehler: {},
				meldung: 'Speichern fehlgeschlagen. Bitte versuche es erneut.'
			});
		}
		if (!gefunden) error(404, 'Dieses Werk gibt es nicht (mehr).');
		redirect(303, `/werke/${params.id}?meldung=aktualisiert`);
	}
};
