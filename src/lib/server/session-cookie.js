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

/**
 * Only allows redirects to paths inside the app (no open redirect).
 * @param {string | null} ziel
 */
export function sicheresZiel(ziel) {
	return ziel && ziel.startsWith('/') && !ziel.startsWith('//') ? ziel : '/';
}
