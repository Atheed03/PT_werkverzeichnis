import { redirect } from '@sveltejs/kit';
import { ladeSession, SESSION_COOKIE } from '#lib/server/auth.js';
import { DESIGN_COOKIE, gueltigesDesign } from '#lib/darstellung.js';

/** Pages that can be opened without being signed in. */
const OEFFENTLICH = ['/login', '/registrieren'];

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
	const token = event.cookies.get(SESSION_COOKIE);
	event.locals.user = await ladeSession(token);
	if (token && !event.locals.user) event.cookies.delete(SESSION_COOKIE, { path: '/' });

	const pfad = event.url.pathname;
	const oeffentlich = OEFFENTLICH.some((p) => pfad === p || pfad.startsWith(p + '/'));

	if (!event.locals.user && !oeffentlich) {
		const ziel = pfad === '/' ? '' : `?ziel=${encodeURIComponent(pfad + event.url.search)}`;
		redirect(303, `/login${ziel}`);
	}
	if (event.locals.user && oeffentlich) redirect(303, '/');

	// set the chosen appearance on <html> already on the server, so the page does not flash
	const design = gueltigesDesign(event.cookies.get(DESIGN_COOKIE));
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%design%', design)
	});
}
