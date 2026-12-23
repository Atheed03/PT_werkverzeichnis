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
	/** @type {string[]} console errors from frames that are not our page (see below) */
	const fremdeFrames = [];
	page.on('console', (m) => {
		if (m.type() !== 'error') return;
		const eigeneSeite = m.location().url.startsWith(new URL(page.url() || 'http://x').origin);
		(eigeneSeite ? probleme : fremdeFrames).push(`console: ${m.text()} (${m.location().url})`);
	});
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

	// Netlify injects the "Powered by Netlify" badge on Free-plan projects; it runs in its own
	// inline frame without our nonce. Our CSP blocks it on purpose; according to the Netlify docs
	// the badge then simply does not render and nothing else is affected. Errors from such frames
	// are only accepted live and only if they are exactly this CSP block.
	const unerwartet = fremdeFrames.filter(
		(p) =>
			!(
				LIVE && p.includes('Executing inline script violates the following Content Security Policy')
			)
	);
	if (fremdeFrames.length > unerwartet.length) {
		test.info().annotations.push({
			type: 'hinweis',
			description: 'Von Netlify eingefügtes Badge-Skript durch die CSP blockiert (gewollt)'
		});
	}
	probleme.push(...unerwartet);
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
		// new address per run: the login brake (5 attempts per account) must not block the smoke test
		email: `smoke-${Date.now()}@example.ch`,
		passwort: 'kein-passwort'
	});
	expect(res.type).toBe('failure');
	// live: the DB answered (wrong login); locally without DB: 503 instead of a crash
	expect(res.data).toContain(LIVE ? 'f.login_falsch' : 'f.datenbank');
});
