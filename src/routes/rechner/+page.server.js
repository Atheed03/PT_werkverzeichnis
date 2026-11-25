import { ladeEinstellungen } from '#lib/server/werke.js';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
	return { einstellungen: await ladeEinstellungen() };
}
