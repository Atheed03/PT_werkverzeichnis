import { test, expect } from '@playwright/test';

// Smoke test: "does the deployed app start and are the most important paths alive?"
// Read-only (no accounts, no data), so it may run against the live app after every deploy.
// Locally it runs against the production build without a database.

const LIVE = !!process.env.BASE_URL;

/**
 * @param {import('@playwright/test').APIRequestContext} request
 * @param {string} baseURL
 * @param {Record<string, string>} felder
 */
async function loginVersuch(request, baseURL, felder) {
	const res = await request.post('/login', {
		form: felder,
		headers: {
			origin: new URL(baseURL).origin,
			accept: 'application/json',
			'x-sveltekit-action': 'true'
		}
	});
	return res.json();
}

test('S01 Login-Seite lädt ohne Fehler, alle Dateien kommen an', async ({ page }) => {
	/** @type {string[]} */
	const probleme = [];
	page.on('console', (m) => m.type() === 'error' && probleme.push(`console: ${m.text()}`));
	page.on('pageerror', (e) => probleme.push(`pageerror: ${e.message}`));
	page.on('response', (r) => r.status() >= 400 && probleme.push(`${r.status()} ${r.url()}`));

	const start = Date.now();
	const res = await page.goto('/login');
	await page.waitForLoadState('networkidle');
	expect(res?.status()).toBe(200);
	expect(Date.now() - start, 'Ladezeit in ms').toBeLessThan(LIVE ? 6000 : 3000);

	await expect(page).toHaveTitle(/Werkverzeichnis/);
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
	await expect(page.getByLabel('E-Mail')).toBeVisible();
	await expect(page.getByLabel('Passwort')).toBeVisible();

	// Our own scripts carry a CSP nonce and must run: SvelteKit's start script sets a global.
	const appGestartet = await page.evaluate(() =>
		Object.keys(window).some((k) => k.startsWith('__sveltekit'))
	);
	expect(appGestartet, 'SvelteKit-Skript mit Nonce ausgeführt').toBe(true);

	// Netlify injects the "Powered by Netlify" badge as an inline script without our nonce on
	// Free-plan projects. Our CSP blocks it on purpose; according to the Netlify docs the badge
	// then simply does not render and nothing else is affected. Only these blocks are accepted.
	const fremdeInlineSkripte = await page.evaluate(
		() => [...document.scripts].filter((s) => !s.src && !s.nonce && s.textContent?.trim()).length
	);
	const csp = probleme.filter((p) => p.includes('Executing inline script violates'));
	if (LIVE && csp.length > 0 && csp.length <= fremdeInlineSkripte) {
		test.info().annotations.push({
			type: 'hinweis',
			description: `${csp.length} von Netlify eingefügtes Inline-Skript durch die CSP blockiert (Badge)`
		});
		probleme.splice(0, probleme.length, ...probleme.filter((p) => !csp.includes(p)));
	}
	expect(probleme).toEqual([]);
});

test('S02 Registrieren-Seite lädt', async ({ page }) => {
	const res = await page.goto('/registrieren');
	expect(res?.status()).toBe(200);
	await expect(page.getByRole('button', { name: 'Konto erstellen' })).toBeVisible();
});

test('S03 geschützte Seiten leiten Gäste zum Login um', async ({ request }) => {
	for (const pfad of ['/', '/rechner', '/einstellungen', '/werke/neu']) {
		const res = await request.get(pfad, { maxRedirects: 0 });
		expect(res.status(), pfad).toBe(303);
		expect(res.headers().location, pfad).toMatch(/^\/login/);
	}
});

test('S04 Sprachwechsel auf der Login-Seite funktioniert', async ({ page }) => {
	await page.goto('/login');
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'English' }).click();
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
});

test('S05 Datenbank: Live verbunden, lokal ohne DB mit verständlicher Meldung', async ({
	request,
	baseURL
}) => {
	const res = await loginVersuch(request, /** @type {string} */ (baseURL), {
		email: 'smoke-test-gibt-es-nicht@example.ch',
		passwort: 'kein-passwort'
	});
	expect(res.type).toBe('failure');
	// live: the DB answered (wrong login); locally without DB: 503 instead of a crash
	expect(res.data).toContain(LIVE ? 'f.login_falsch' : 'f.datenbank');
});
