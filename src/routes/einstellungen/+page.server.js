import { fail } from '@sveltejs/kit';
import { ladeEinstellungen, speichereEinstellungen } from '#lib/server/werke.js';
import { validiereEinstellungen } from '#lib/validierung.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	return { einstellungen: await ladeEinstellungen() };
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request }) => {
		const { werte, fehler, ok } = validiereEinstellungen(await request.formData());
		if (!ok) return fail(400, { fehler });
		try {
			await speichereEinstellungen(werte);
		} catch (e) {
			console.error(e);
			return fail(500, {
				fehler: {},
				meldung: 'Speichern fehlgeschlagen. Bitte versuche es erneut.'
			});
		}
		return { gespeichert: true };
	}
};
