import { fail, redirect } from '@sveltejs/kit';
import { anmelden, erstelleSession } from '#lib/server/auth.js';
import { setzeSessionCookie, sicheresZiel } from '#lib/server/session-cookie.js';
import { validiereAnmeldung } from '#lib/validierung.js';

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, cookies, url }) => {
		const { werte, fehler, ok } = validiereAnmeldung(await request.formData());
		if (!ok) return fail(400, { email: werte.email, fehler });

		let userId, sitzung;
		try {
			userId = await anmelden(werte.email, werte.passwort);
			if (userId) sitzung = await erstelleSession(userId);
		} catch (e) {
			console.error('[login]', /** @type {Error} */ (e)?.message);
			return fail(503, { email: werte.email, fehler: {}, meldung: 'f.datenbank' });
		}
		if (!userId || !sitzung) {
			return fail(400, {
				email: werte.email,
				fehler: {},
				meldung: 'f.login_falsch'
			});
		}
		setzeSessionCookie(cookies, sitzung.token, sitzung.ablauf);
		redirect(303, sicheresZiel(url.searchParams.get('ziel')));
	}
};
