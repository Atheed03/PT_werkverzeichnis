import { redirect } from '@sveltejs/kit';
import { abmelden, SESSION_COOKIE } from '#lib/server/auth.js';

/** @type {import('./$types').PageServerLoad} */
export function load() {
	redirect(303, '/einstellungen');
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async ({ cookies }) => {
		await abmelden(cookies.get(SESSION_COOKIE));
		cookies.delete(SESSION_COOKIE, { path: '/' });
		redirect(303, '/login');
	}
};
