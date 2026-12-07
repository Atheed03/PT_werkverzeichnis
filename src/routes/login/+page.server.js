import { fail, redirect } from '@sveltejs/kit';
import { anmelden, erstelleSession } from '#lib/server/auth.js';
import { setzeSessionCookie, sicheresZiel } from '#lib/server/session-cookie.js';
import { validiereAnmeldung } from '#lib/validierung.js';

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, cookies, url }) => {
		const { werte, fehler, ok } = validiereAnmeldung(await request.formData());
		if (!ok) return fail(400, { email: werte.email, fehler });

		const userId = await anmelden(werte.email, werte.passwort);
		if (!userId) {
			return fail(400, {
				email: werte.email,
				fehler: {},
				meldung: 'E-Mail oder Passwort ist falsch.'
			});
		}
		const { token, ablauf } = await erstelleSession(userId);
		setzeSessionCookie(cookies, token, ablauf);
		redirect(303, sicheresZiel(url.searchParams.get('ziel')));
	}
};
