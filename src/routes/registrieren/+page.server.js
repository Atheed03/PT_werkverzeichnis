import { fail, redirect } from '@sveltejs/kit';
import { registriere, erstelleSession } from '#lib/server/auth.js';
import { setzeSessionCookie } from '#lib/server/session-cookie.js';
import { validiereRegistrierung } from '#lib/validierung.js';

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, cookies }) => {
		const { werte, fehler, ok } = validiereRegistrierung(await request.formData());
		const zurueck = { name: werte.name, email: werte.email };
		if (!ok) return fail(400, { ...zurueck, fehler });

		let userId, sitzung;
		try {
			userId = await registriere(werte);
			if (userId) sitzung = await erstelleSession(userId);
		} catch (e) {
			console.error('[registrieren]', /** @type {Error} */ (e)?.message);
			return fail(503, { ...zurueck, fehler: {}, meldung: 'f.datenbank' });
		}
		if (!userId || !sitzung) {
			return fail(400, {
				...zurueck,
				fehler: { email: 'f.email_vergeben' }
			});
		}
		setzeSessionCookie(cookies, sitzung.token, sitzung.ablauf);
		redirect(303, '/');
	}
};
