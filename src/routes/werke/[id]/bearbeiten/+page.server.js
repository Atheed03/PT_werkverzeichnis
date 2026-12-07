import { error, fail, redirect } from '@sveltejs/kit';
import { validiereWerk } from '#lib/validierung.js';
import { ladeWerk, aktualisiereWerk, listeWerke, ladeEinstellungen } from '#lib/server/werke.js';
import { benutzerId } from '#lib/server/benutzer.js';
import { bildAusFormular } from '#lib/server/bilder.js';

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
		const daten = await request.formData();
		const { werte, fehler, ok } = validiereWerk(daten);
		if (!ok) return fail(400, { werte, fehler });

		const userId = benutzerId(locals);
		let gefunden;
		try {
			const bild = await bildAusFormular(userId, daten);
			if (bild.fehler) return fail(400, { werte, fehler: { bild: bild.fehler } });
			gefunden = await aktualisiereWerk(userId, params.id, werte, bild);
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
