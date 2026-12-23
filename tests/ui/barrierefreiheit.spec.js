import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { registriere, beispieldaten, oeffne } from '../hilfen.js';

// UI/UX: automated accessibility check (axe-core, WCAG 2.2 AA) on every screen in
// light and dark mode, plus layout rules from the mockup (mobile first).

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// Befund U1 (fixed) also has its own test (U07) with exactly this rule.
const NAME_REGEL = ['label-content-name-mismatch'];

/**
 * Runs axe and returns a readable list of violations.
 * @param {import('@playwright/test').Page} page
 * @param {{ nurRegeln?: string[] }} [optionen]
 */
async function axe(page, { nurRegeln } = {}) {
	const builder = new AxeBuilder({ page });
	if (nurRegeln) builder.withRules(nurRegeln);
	else builder.withTags(WCAG);
	const { violations } = await builder.analyze();
	return violations.map((v) => ({
		regel: v.id,
		wirkung: v.impact,
		hilfe: v.help,
		stellen: v.nodes.slice(0, 3).map((n) => n.target.join(' '))
	}));
}

/** @type {Array<[string, (page: import('@playwright/test').Page, ids: Record<string, string>) => Promise<void>]>} */
const SEITEN = [
	['Werke (Übersicht)', async (page) => oeffne(page, '/')],
	['Werke gefiltert', async (page) => oeffne(page, '/?status=verkauft')],
	['Neues Werk, Schritt 1', async (page) => oeffne(page, '/werke/neu')],
	[
		'Neues Werk, Schritt 2',
		async (page) => {
			await oeffne(page, '/werke/neu');
			await page.getByLabel('Titel').fill('Abendrot');
			await page.getByLabel('Breite (cm)').fill('50');
			await page.getByLabel('Höhe (cm)').fill('70');
			await page.getByRole('button', { name: 'Weiter zum Preis' }).click();
			await expect(page.getByRole('heading', { name: 'Preis berechnen' })).toBeVisible();
		}
	],
	[
		'Neues Werk mit Fehlern',
		async (page) => {
			await oeffne(page, '/werke/neu');
			await page.getByRole('button', { name: 'Weiter zum Preis' }).click();
			await expect(page.getByLabel('Titel')).toHaveAttribute('aria-invalid', 'true');
		}
	],
	['Werk (Detail)', async (page, ids) => oeffne(page, `/werke/${ids['Stille Stunde']}`)],
	['Werk (verkauft)', async (page, ids) => oeffne(page, `/werke/${ids['Rheinufer']}`)],
	['Werk (geplant)', async (page, ids) => oeffne(page, `/werke/${ids['Seeblick (Auftrag)']}`)],
	[
		'Dialog «Als verkauft»',
		async (page, ids) => {
			await oeffne(page, `/werke/${ids['Stille Stunde']}`);
			await page.getByRole('button', { name: 'Als verkauft' }).click();
			await expect(page.getByRole('dialog')).toBeVisible();
		}
	],
	[
		'Werk bearbeiten',
		async (page, ids) => oeffne(page, `/werke/${ids['Fragment III']}/bearbeiten`)
	],
	['Rechner', async (page) => oeffne(page, '/rechner')],
	['Einstellungen', async (page) => oeffne(page, '/einstellungen')]
];

for (const design of ['hell', 'dunkel']) {
	test.describe(`Barrierefreiheit (${design})`, () => {
		test.beforeEach(async ({ page, baseURL }) => {
			const url = new URL(/** @type {string} */ (baseURL));
			await page.context().addCookies([{ name: 'design', value: design, url: url.origin }]);
		});

		for (const pfad of ['/login', '/registrieren']) {
			test(`U01 ${pfad} ohne WCAG-Verstösse`, async ({ page }) => {
				await oeffne(page, pfad);
				expect(await axe(page)).toEqual([]);
			});
		}

		for (const [name, oeffneSeite] of SEITEN) {
			test(`U01 ${name} ohne WCAG-Verstösse`, async ({ page, baseURL }) => {
				await registriere(page.request, /** @type {string} */ (baseURL));
				const ids = await beispieldaten(page, /** @type {string} */ (baseURL));
				await oeffneSeite(page, ids);
				expect(await axe(page)).toEqual([]);
			});
		}
	});
}

test.describe('Layout und Bedienung', () => {
	test.beforeEach(async ({ page, baseURL }) => {
		await registriere(page.request, /** @type {string} */ (baseURL));
		await beispieldaten(page, /** @type {string} */ (baseURL));
	});

	test('U02 kein seitliches Scrollen auf keiner Seite', async ({ page }) => {
		for (const pfad of ['/', '/werke/neu', '/rechner', '/einstellungen']) {
			await oeffne(page, pfad);
			const zuBreit = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth
			);
			expect(zuBreit, pfad).toBeLessThanOrEqual(0);
		}
	});

	/**
	 * Lists interactive elements smaller than `min` px on the main screens.
	 * @param {import('@playwright/test').Page} page
	 * @param {number} min
	 */
	async function kleineZiele(page, min) {
		/** @type {string[]} */
		const zuKlein = [];
		for (const pfad of ['/', '/werke/neu', '/rechner', '/einstellungen']) {
			await oeffne(page, pfad);
			const liste = await page.evaluate(
				(min) =>
					[
						...document.querySelectorAll(
							'a[href], button, input:not([type=hidden]):not([type=file]):not([type=radio]), select, label:has(input[type=radio])'
						)
					]
						.filter(
							(el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden'
						)
						.map((el) => {
							const r = el.getBoundingClientRect();
							const name = (el.getAttribute('aria-label') ?? el.textContent ?? '')
								.trim()
								.slice(0, 30);
							return { name: `${el.tagName.toLowerCase()} «${name}»`, b: r.width, h: r.height };
						})
						.filter((x) => x.b < min || x.h < min)
						.map((x) => `${x.name} ${Math.round(x.b)}×${Math.round(x.h)}`),
				min
			);
			zuKlein.push(...liste.map((x) => `${pfad}: ${x}`));
		}
		return zuKlein;
	}

	test('U03 Tippflächen mindestens 24 × 24 px (WCAG 2.2, 2.5.8)', async ({ page }) => {
		expect(await kleineZiele(page, 24)).toEqual([]);
	});

	// Befund U2 (behoben, Regressionstest): Filter-Chips (34 px), «Zurück» (36 px), «Neu» und Auswahlfelder (40 px) liegen unter 44 px.
	test('U03b Tippflächen mindestens 44 × 44 px wie im Mockup/Apple HIG (Befund U2)', async ({
		page
	}) => {
		expect(await kleineZiele(page, 44)).toEqual([]);
	});

	// Befund U3 (behoben, Regressionstest): Felder haben 15 px Schrift, iOS Safari zoomt beim Antippen in die Seite.
	test('U04 Eingabefelder mit mindestens 16 px Schrift, kein Auto-Zoom auf dem iPhone (Befund U3)', async ({
		page
	}) => {
		for (const pfad of ['/werke/neu', '/rechner', '/einstellungen']) {
			await oeffne(page, pfad);
			const kleine = await page.evaluate(() =>
				[
					...document.querySelectorAll(
						'input:not([type=hidden]):not([type=range]):not([type=radio]):not([type=file]), select'
					)
				]
					.filter((el) => parseFloat(getComputedStyle(el).fontSize) < 16)
					.map((el) => el.getAttribute('name'))
			);
			expect(kleine, pfad).toEqual([]);
		}
	});

	test('U05 mit der Tastatur bedienbar, Fokus ist sichtbar', async ({ page }) => {
		await oeffne(page, '/rechner');
		/** @type {string[]} */
		const ohneFokusRahmen = [];
		let besucht = 0;
		for (let i = 0; i < 20; i++) {
			await page.keyboard.press('Tab');
			const info = await page.evaluate(() => {
				const el = /** @type {HTMLElement} */ (document.activeElement);
				if (el === document.body) return null;
				const s = getComputedStyle(el);
				const sichtbar = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0;
				return {
					name: `${el.tagName} ${el.getAttribute('aria-label') ?? el.textContent?.trim().slice(0, 20) ?? ''}`,
					sichtbar: sichtbar || s.boxShadow !== 'none'
				};
			});
			if (!info) break; // end of the page reached
			besucht++;
			if (!info.sichtbar) ohneFokusRahmen.push(info.name);
		}
		expect(besucht, 'Felder, Regler und Navigation per Tab erreichbar').toBeGreaterThanOrEqual(7);
		expect(ohneFokusRahmen).toEqual([]);
	});

	test('U06 die untere Navigation verdeckt das letzte Werk nicht', async ({ page }) => {
		await oeffne(page, '/');
		await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
		const letztes = await page.locator('main li').last().boundingBox();
		const nav = await page.getByRole('navigation', { name: 'Hauptnavigation' }).boundingBox();
		expect(letztes && nav && letztes.y + letztes.height <= nav.y + 1).toBe(true);
	});

	// Befund U1 (behoben, Regressionstest): «DE»/«EN» und «Neu» heissen für Screenreader anders als sichtbar (WCAG 2.5.3).
	test('U07 sichtbarer Text ist Teil des zugänglichen Namens (Befund U1)', async ({ page }) => {
		/** @type {unknown[]} */
		const verstoesse = [];
		for (const pfad of ['/', '/einstellungen']) {
			await oeffne(page, pfad);
			verstoesse.push(...(await axe(page, { nurRegeln: NAME_REGEL })));
		}
		await page.context().clearCookies();
		await oeffne(page, '/login');
		verstoesse.push(...(await axe(page, { nurRegeln: NAME_REGEL })));
		expect(verstoesse).toEqual([]);
	});
});
