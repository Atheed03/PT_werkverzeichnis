import { test, expect } from '@playwright/test';

// Penetration test, part 2: protections that only exist in the production build
// (in the dev server SvelteKit switches the CSRF check off). Read-only.

const LIVE = !!process.env.BASE_URL;

test('P04 CSRF: Formulare von fremden Seiten werden abgewiesen (403)', async ({
	request,
	baseURL
}) => {
	const eigene = new URL(/** @type {string} */ (baseURL)).origin;
	for (const origin of ['https://boese.example', 'null', undefined]) {
		const res = await request.post('/login', {
			form: { email: 'csrf@example.ch', passwort: 'csrf-test' },
			headers: origin ? { origin } : {},
			maxRedirects: 0
		});
		expect(res.status(), `Origin ${origin}`).toBe(403);
		expect(await res.text()).toContain('Cross-site');
	}
	// control: the same request from the own origin is processed
	const ok = await request.post('/login', {
		form: { email: 'csrf@example.ch', passwort: 'csrf-test' },
		headers: { origin: eigene },
		maxRedirects: 0
	});
	expect(ok.status()).not.toBe(403);
});

test('P16 Fehlerseiten zeigen keine technischen Details', async ({ request }) => {
	const res = await request.get('/login/gibt-es-nicht');
	expect(res.status()).toBe(404);
	const html = await res.text();
	expect(html).not.toMatch(/at \S+ \(|\.js:\d+:\d+|MongoServerError|MONGODB_URI|node_modules/);
});

test('P19 im Browser-Code stehen keine Geheimnisse', async ({ page }) => {
	/** @type {string[]} */
	const skripte = [];
	page.on('response', async (r) => {
		if (r.request().resourceType() === 'script') skripte.push(await r.text());
	});
	await page.goto('/login');
	await page.waitForLoadState('networkidle');
	expect(skripte.length).toBeGreaterThan(0);
	for (const code of skripte) {
		expect(code).not.toMatch(/mongodb(\+srv)?:\/\/|MONGODB_URI|passwortHash/);
	}
});

test('P20 HTTPS mit HSTS (nur live)', async ({ request }) => {
	test.skip(!LIVE, 'lokal läuft die App ohne HTTPS');
	const res = await request.get('/login');
	expect(res.url()).toMatch(/^https:/);
	expect(res.headers()['strict-transport-security']).toMatch(/max-age=\d+/);
});

// Befund S3 (behoben, Regressionstest): Sicherheits-Header gegen Clickjacking, MIME-Sniffing und fremde Skripte.
test('P15 Sicherheits-Header und Content Security Policy sind gesetzt (Befund S3)', async ({
	request
}) => {
	const h = (await request.get('/login')).headers();
	expect(h['x-content-type-options']).toBe('nosniff');
	expect(h['x-frame-options']).toBe('DENY');
	expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
	const csp = h['content-security-policy'] ?? '';
	expect(csp).toContain("frame-ancestors 'none'");
	expect(csp).toMatch(/script-src 'self' 'nonce-/);
	expect(csp).toContain("object-src 'none'");
});
