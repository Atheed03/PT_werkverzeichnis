import { fail } from '@sveltejs/kit';
import { ladeEinstellungen, speichereEinstellungen } from '#lib/server/werke.js';
import { validiereEinstellungen } from '#lib/validierung.js';
import { benutzerId } from '#lib/server/benutzer.js';
import { DESIGN_COOKIE, gueltigesDesign } from '#lib/darstellung.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ locals, cookies }) {
	return {
		einstellungen: await ladeEinstellungen(benutzerId(locals)),
		design: gueltigesDesign(cookies.get(DESIGN_COOKIE))
	};
}

/** @type {import('./$types').Actions} */
export const actions = {
	speichern: async ({ request, locals }) => {
		const { werte, fehler, ok } = validiereEinstellungen(await request.formData());
		if (!ok) return fail(400, { fehler });
		try {
			await speichereEinstellungen(benutzerId(locals), werte);
		} catch (e) {
			console.error(e);
			return fail(500, {
				fehler: {},
				meldung: 'Speichern fehlgeschlagen. Bitte versuche es erneut.'
			});
		}
		return { gespeichert: true };
	},

	// appearance is stored per device (cookie), not per account
	darstellung: async ({ request, cookies }) => {
		const design = gueltigesDesign(String((await request.formData()).get('design')));
		cookies.set(DESIGN_COOKIE, design, {
			path: '/',
			maxAge: 60 * 60 * 24 * 365,
			sameSite: 'lax',
			httpOnly: false
		});
		return { design };
	}
};
