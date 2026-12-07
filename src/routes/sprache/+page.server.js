import { redirect } from '@sveltejs/kit';
import { SPRACH_COOKIE, gueltigeSprache } from '#lib/i18n/uebersetze.js';
import { sicheresZiel } from '#lib/server/session-cookie.js';

/** @type {import('./$types').PageServerLoad} */
export function load() {
	redirect(303, '/');
}

/** @type {import('./$types').Actions} */
export const actions = {
	// stores the language per device and returns to the page the form was sent from
	default: async ({ request, cookies }) => {
		const daten = await request.formData();
		const sprache = gueltigeSprache(String(daten.get('sprache')));
		cookies.set(SPRACH_COOKIE, sprache, {
			path: '/',
			maxAge: 60 * 60 * 24 * 365,
			sameSite: 'lax',
			httpOnly: false
		});
		redirect(303, sicheresZiel(String(daten.get('zurueck') ?? '/')));
	}
};
