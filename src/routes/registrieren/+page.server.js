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

		const userId = await registriere(werte);
		if (!userId) {
			return fail(400, {
				...zurueck,
				fehler: { email: 'Mit dieser E-Mail-Adresse gibt es schon ein Konto.' }
			});
		}
		const { token, ablauf } = await erstelleSession(userId);
		setzeSessionCookie(cookies, token, ablauf);
		redirect(303, '/');
	}
};
