import { error, fail, redirect } from '@sveltejs/kit';
import { validiereWerk } from '#lib/validierung.js';
import { ladeWerk, aktualisiereWerk, listeWerke, ladeEinstellungen } from '#lib/server/werke.js';
import { benutzerId } from '#lib/server/benutzer.js';
import { bildAusFormular, loescheBild } from '#lib/server/bilder.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params, locals }) {
	const userId = benutzerId(locals);
	const [werk, einstellungen, vergleich] = await Promise.all([
		ladeWerk(userId, params.id),
		ladeEinstellungen(userId),
		listeWerke(userId)
	]);
	if (!werk) error(404, 'f.werk_nicht_gefunden');
	return { werk, einstellungen, vergleich };
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, params, locals }) => {
		const daten = await request.formData();
		const { werte, fehler, ok } = validiereWerk(daten);
		if (!ok) return fail(400, { werte, fehler });

		const userId = benutzerId(locals);
		// check first, so no photo is stored for a work that does not exist
		if (!(await ladeWerk(userId, params.id))) error(404, 'f.werk_nicht_gefunden');
		let gefunden;
		/** @type {string | null | undefined} */
		let neuesBild;
		try {
			const bild = await bildAusFormular(userId, daten);
			if (bild.fehler) return fail(400, { werte, fehler: { bild: bild.fehler } });
			neuesBild = bild.bildId;
			gefunden = await aktualisiereWerk(userId, params.id, werte, bild);
		} catch (e) {
			console.error(e);
			await loescheBild(userId, neuesBild).catch(() => {});
			return fail(500, {
				werte,
				fehler: {},
				meldung: 'f.speichern'
			});
		}
		if (!gefunden) error(404, 'f.werk_nicht_gefunden');
		redirect(303, `/werke/${params.id}?meldung=aktualisiert`);
	}
};
