import { dev } from '$app/env';
import { SESSION_COOKIE } from './auth.js';

/**
 * Sets the session cookie (httpOnly, secure in production, SameSite=Lax).
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @param {string} token
 * @param {Date} ablauf
 */
export function setzeSessionCookie(cookies, token, ablauf) {
	cookies.set(SESSION_COOKIE, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: !dev,
		expires: ablauf
	});
}

const BASIS = 'http://app.invalid';

/**
 * Only allows redirects to paths inside the app (no open redirect).
 * The target is resolved like a browser does, so tricks such as "/\\evil.example"
 * or tabs and line breaks are recognised as another site.
 * @param {string | null} ziel
 */
export function sicheresZiel(ziel) {
	if (!ziel || !ziel.startsWith('/')) return '/';
	try {
		const url = new URL(ziel, BASIS);
		return url.origin === BASIS ? url.pathname + url.search + url.hash : '/';
	} catch {
		return '/';
	}
}
