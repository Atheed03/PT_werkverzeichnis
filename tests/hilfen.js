import { expect } from '@playwright/test';

/** @typedef {import('@playwright/test').APIRequestContext} Request */
/** @typedef {import('@playwright/test').Page} Page */

export const PASSWORT = 'pinsel-2026';

/** Unique e-mail per test, so parallel tests never share an account. */
export function neueEmail(prefix = 'test') {
	return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.ch`;
}

/**
 * Sends a form action like the enhanced form in the browser does
 * (same origin, JSON answer instead of HTML).
 * @param {Request} request
 * @param {string} baseURL
 * @param {string} pfad e.g. '/werke/neu' or '/werke/<id>?/verkauft'
 * @param {Record<string, string | number | boolean>} [felder]
 * @param {Record<string, string>} [header]
 * @returns {Promise<{ type: string, status: number, location?: string, data?: string, http: number }>}
 */
export async function aktion(request, baseURL, pfad, felder = {}, header = {}) {
	const res = await request.post(pfad, {
		form: felder,
		headers: {
			origin: new URL(baseURL).origin,
			accept: 'application/json',
			'x-sveltekit-action': 'true',
			...header
		},
		maxRedirects: 0
	});
	const text = await res.text();
	try {
		return { ...JSON.parse(text), http: res.status() };
	} catch {
		return { type: 'text', status: res.status(), data: text, http: res.status() };
	}
}

/**
 * Creates an account through the form action; the session cookie is stored in
 * the request context (for page.request also in the browser).
 * @param {Request} request
 * @param {string} baseURL
 * @param {{ name?: string, email?: string }} [daten]
 */
export async function registriere(request, baseURL, daten = {}) {
	const email = daten.email ?? neueEmail();
	const res = await aktion(request, baseURL, '/registrieren', {
		name: daten.name ?? 'Testperson',
		email,
		passwort: PASSWORT
	});
	expect(res, 'Registrierung').toMatchObject({ type: 'redirect', location: '/' });
	return email;
}

/**
 * Loads the four example works and returns their ids by title.
 * @param {Page} page
 * @param {string} baseURL
 * @returns {Promise<Record<string, string>>}
 */
export async function beispieldaten(page, baseURL) {
	const res = await aktion(page.request, baseURL, '/?/beispieldaten');
	expect(res.type).toBe('redirect');
	await oeffne(page, '/');
	/** @type {Record<string, string>} */
	const ids = {};
	for (const link of await page.locator('main li a[href^="/werke/"]').all()) {
		const titel = (await link.locator('h2').textContent())?.trim() ?? '';
		ids[titel] =
			String(await link.getAttribute('href'))
				.split('/')
				.pop() ?? '';
	}
	return ids;
}

/**
 * Opens a page and waits until Svelte has hydrated it (event handlers attached).
 * @param {Page} page
 * @param {string} pfad
 */
export async function oeffne(page, pfad) {
	await page.goto(pfad);
	await page.waitForLoadState('networkidle');
}

/**
 * Waits for the navigation after a form submit.
 * @param {Page} page
 * @param {RegExp | string} url
 */
export async function warteAuf(page, url) {
	await page.waitForURL(url);
	await page.waitForLoadState('networkidle');
}
