import { redirect } from '@sveltejs/kit';
import { ladeSession, SESSION_COOKIE } from '#lib/server/auth.js';
import { DESIGN_COOKIE, gueltigesDesign } from '#lib/darstellung.js';
import { SPRACH_COOKIE, gueltigeSprache, htmlLang } from '#lib/i18n/uebersetze.js';

/**
 * Security headers for every response (the Content Security Policy itself is
 * configured in vite.config.js, SvelteKit adds nonces for its own scripts).
 */
export const SICHERHEITS_HEADER = {
	'x-content-type-options': 'nosniff',
	'x-frame-options': 'DENY',
	'referrer-policy': 'strict-origin-when-cross-origin',
	'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
	'cross-origin-opener-policy': 'same-origin'
};

/** Pages that can be opened without being signed in. */
const OEFFENTLICH = ['/login', '/registrieren', '/sprache'];

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
	event.locals.sprache = gueltigeSprache(
		event.cookies.get(SPRACH_COOKIE),
		event.request.headers.get('accept-language')
	);

	const token = event.cookies.get(SESSION_COOKIE);
	try {
		event.locals.user = await ladeSession(token);
		if (token && !event.locals.user) event.cookies.delete(SESSION_COOKIE, { path: '/' });
	} catch (fehler) {
		// database not reachable: treat as signed out instead of failing every page;
		// the sign-in form then shows a clear message
		console.error(
			'[auth] Session konnte nicht geladen werden:',
			/** @type {Error} */ (fehler)?.message
		);
		event.locals.user = null;
	}

	const pfad = event.url.pathname;
	const oeffentlich = OEFFENTLICH.some((p) => pfad === p || pfad.startsWith(p + '/'));

	if (!event.locals.user && !oeffentlich) {
		const ziel = pfad === '/' ? '' : `?ziel=${encodeURIComponent(pfad + event.url.search)}`;
		redirect(303, `/login${ziel}`);
	}
	if (event.locals.user && oeffentlich && pfad !== '/sprache') redirect(303, '/');

	// set the chosen appearance on <html> already on the server, so the page does not flash
	const design = gueltigesDesign(event.cookies.get(DESIGN_COOKIE));
	const antwort = await resolve(event, {
		transformPageChunk: ({ html }) =>
			html.replace('%design%', design).replace('%lang%', htmlLang(event.locals.sprache))
	});
	for (const [name, wert] of Object.entries(SICHERHEITS_HEADER)) {
		if (!antwort.headers.has(name)) antwort.headers.set(name, wert);
	}
	return antwort;
}

/**
 * Logs unexpected errors (visible in the Netlify function logs) and shows a
 * translated message instead of technical details. Errors thrown with error()
 * keep their own message.
 * @type {import('@sveltejs/kit/hooks').HandleServerError}
 */
export function handleError(fehler) {
	if (fehler.kind !== 'unknown') return;
	console.error(
		`[fehler] ${fehler.event.request.method} ${fehler.event.url.pathname}:`,
		fehler.error
	);
	return { message: 'fehlerseite.allgemein' };
}
