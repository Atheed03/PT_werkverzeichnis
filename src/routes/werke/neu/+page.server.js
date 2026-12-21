import { fail, redirect } from '@sveltejs/kit';
import { validiereWerk, startStatus } from '#lib/validierung.js';
import { erstelleWerk, listeWerke, ladeEinstellungen } from '#lib/server/werke.js';
import { benutzerId } from '#lib/server/benutzer.js';
import { bildAusFormular, loescheBild } from '#lib/server/bilder.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ url, locals }) {
	const userId = benutzerId(locals);
	const [einstellungen, vergleich] = await Promise.all([
		ladeEinstellungen(userId),
		listeWerke(userId)
	]);
	/** @type {Record<string, string>} */
	const vorlage = {};
	// values handed over from the calculator
	for (const key of ['breite', 'hoehe', 'faktor', 'material', 'versand', 'stand']) {
		const wert = url.searchParams.get(key);
		if (wert) vorlage[key] = wert;
	}
	return { einstellungen, vergleich, vorlage };
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, locals }) => {
		const daten = await request.formData();
		const { werte, fehler, ok } = validiereWerk(daten);
		if (!ok) return fail(400, { werte, fehler });

		const userId = benutzerId(locals);
		let id;
		/** @type {string | null | undefined} */
		let bildId;
		try {
			const bild = await bildAusFormular(userId, daten);
			if (bild.fehler) return fail(400, { werte, fehler: { bild: bild.fehler } });
			bildId = bild.bildId;
			id = await erstelleWerk(userId, werte, bildId ?? null, startStatus(daten.get('stand')));
		} catch (e) {
			console.error(e);
			// do not leave an orphaned photo behind
			await loescheBild(userId, bildId).catch(() => {});
			return fail(500, {
				werte,
				fehler: {},
				meldung: 'f.speichern'
			});
		}
		redirect(303, `/werke/${id}?meldung=gespeichert`);
	}
};
