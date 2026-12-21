import { fail, redirect } from '@sveltejs/kit';
import { anmelden, erstelleSession } from '#lib/server/auth.js';
import { setzeSessionCookie, sicheresZiel } from '#lib/server/session-cookie.js';
import { validiereAnmeldung } from '#lib/validierung.js';
import { wartezeit, merkeFehlversuch, loescheFehlversuche } from '#lib/server/bremse.js';

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ request, cookies, url, getClientAddress }) => {
		const { werte, fehler, ok } = validiereAnmeldung(await request.formData());
		if (!ok) return fail(400, { email: werte.email, fehler });
		const ip = clientAdresse(getClientAddress);

		let userId, sitzung;
		try {
			const minuten = await wartezeit(werte.email, ip);
			if (minuten > 0) {
				return fail(429, {
					email: werte.email,
					fehler: {},
					meldung: 'f.zu_viele_versuche',
					minuten
				});
			}
			userId = await anmelden(werte.email, werte.passwort);
			if (userId) {
				await loescheFehlversuche(werte.email);
				sitzung = await erstelleSession(userId);
			} else {
				await merkeFehlversuch(werte.email, ip);
			}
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

/**
 * IP address of the visitor; falls back to a fixed value if the platform does not provide one.
 * @param {() => string} getClientAddress
 */
function clientAdresse(getClientAddress) {
	try {
		return getClientAddress();
	} catch {
		return 'unbekannt';
	}
}
