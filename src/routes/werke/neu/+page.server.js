import { fail, redirect } from '@sveltejs/kit';
import { validiereWerk } from '#lib/validierung.js';
import { erstelleWerk, listeWerke, ladeEinstellungen } from '#lib/server/werke.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ url }) {
	const [einstellungen, vergleich] = await Promise.all([ladeEinstellungen(), listeWerke()]);
	/** @type {Record<string, string>} */
	const vorlage = {};
	for (const key of ['breite', 'hoehe', 'faktor', 'material']) {
		const wert = url.searchParams.get(key);
		if (wert) vorlage[key] = wert;
	}
	return { einstellungen, vergleich, vorlage };
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request }) => {
		const daten = await request.formData();
		const { werte, fehler, ok } = validiereWerk(daten);
		if (!ok) return fail(400, { werte, fehler });

		let id;
		try {
			id = await erstelleWerk(werte);
		} catch (e) {
			console.error(e);
			return fail(500, {
				werte,
				fehler: {},
				meldung: 'Speichern fehlgeschlagen. Bitte versuche es erneut.'
			});
		}
		redirect(303, `/werke/${id}?meldung=gespeichert`);
	}
};
