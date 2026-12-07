import { ladeEinstellungen } from '#lib/server/werke.js';
import { benutzerId } from '#lib/server/benutzer.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ locals }) {
	return { einstellungen: await ladeEinstellungen(benutzerId(locals)) };
}
