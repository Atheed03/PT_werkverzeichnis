import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests (Playwright).
 * - Locally and in CI they run against the dev server with the in-memory database,
 *   so no test data ends up in MongoDB Atlas.
 * - The smoke tests are read-only (no accounts, no data). They run against the
 *   production build without a database, or with BASE_URL against the live app:
 *   BASE_URL=https://werkverzeichnis-atheed.netlify.app npm run test:smoke
 */
const BASE_URL = process.env.BASE_URL;
const PORT = 4173; // dev server, in-memory database
const PORT_PROD = 4174; // production build (vite preview), no database

/** Phone like the Figma mockup (iPhone 17, 402 × 874), German as in Switzerland. */
const handy = {
	...devices['Pixel 7'],
	viewport: { width: 402, height: 874 },
	locale: 'de-CH',
	channel: 'chrome'
};

export default defineConfig({
	testDir: 'tests',
	timeout: 30_000,
	expect: { timeout: 7_000 },
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI
		? [['github'], ['html', { open: 'never' }]]
		: [['list'], ['html', { open: 'never' }]],
	use: {
		baseURL: BASE_URL ?? `http://localhost:${PORT}`,
		trace: 'retain-on-failure',
		screenshot: 'only-on-failure'
	},
	projects: [
		{
			name: 'smoke',
			testDir: 'tests/smoke',
			use: { ...handy, baseURL: BASE_URL ?? `http://localhost:${PORT_PROD}` }
		},
		...(BASE_URL
			? []
			: [
					{ name: 'e2e', testDir: 'tests/e2e', use: handy },
					{ name: 'blackbox', testDir: 'tests/blackbox', use: handy },
					{ name: 'sicherheit', testDir: 'tests/sicherheit', use: handy },
					{ name: 'ui', testDir: 'tests/ui', use: handy },
					{
						name: 'ui-desktop',
						testDir: 'tests/ui',
						use: { ...devices['Desktop Chrome'], locale: 'de-CH', channel: 'chrome' }
					}
				])
	],
	webServer: BASE_URL
		? undefined
		: [
				{
					command: `npx vite dev --port ${PORT} --strictPort`,
					url: `http://localhost:${PORT}/login`,
					reuseExistingServer: !process.env.CI,
					timeout: 60_000,
					// no MONGODB_URI: the dev server uses the in-memory database
					env: { MONGODB_URI: '' }
				},
				{
					command: `npx vite build && npx vite preview --port ${PORT_PROD} --strictPort`,
					url: `http://localhost:${PORT_PROD}/login`,
					reuseExistingServer: !process.env.CI,
					timeout: 180_000,
					env: { MONGODB_URI: '' }
				}
			]
});
