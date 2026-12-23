import { test, expect } from '@playwright/test';
import { registriere, beispieldaten, oeffne, warteAuf, neueEmail, PASSWORT } from '../hilfen.js';

// End-to-end: complete user journeys through the real UI, like the tasks of the
// usability test on 16.12. (A1–A4 + extras). Each test uses its own account.

/** 1×1 px PNG (valid image, so the browser can scale it down). */
const PNG = Buffer.from(
	'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
	'base64'
);

test.describe('Einstieg', () => {
	test('registrieren, leeres Verzeichnis, Beispieldaten laden', async ({ page }) => {
		await oeffne(page, '/registrieren');
		await page.getByLabel('Name').fill('Kia');
		await page.getByLabel('E-Mail').fill(neueEmail('kia'));
		await page.getByLabel('Passwort').fill(PASSWORT);
		await page.getByRole('button', { name: 'Konto erstellen' }).click();
		await warteAuf(page, '/');

		await expect(page.getByRole('heading', { name: 'Noch keine Werke' })).toBeVisible();
		await page.getByRole('button', { name: 'Beispieldaten laden' }).click();
		await expect(page.getByRole('status')).toContainText('Fünf Beispielwerke');
		await expect(page.locator('main li')).toHaveCount(5);
		await expect(page.getByText('5 Werke · 3 verfügbar')).toBeVisible();
		// example works come with pictures (finding U5 / TP1)
		await expect(page.locator('main li img')).toHaveCount(5);
	});

	test('Login führt zur ursprünglich gewünschten Seite zurück', async ({
		page,
		browser,
		baseURL
	}) => {
		// account created in a separate context, then signed in as a guest
		const konto = await browser.newContext();
		const email = await registriere(konto.request, /** @type {string} */ (baseURL));
		await konto.close();

		await page.goto('/rechner');
		await expect(page).toHaveURL('/login?ziel=%2Frechner');
		await page.waitForLoadState('networkidle');
		await page.getByLabel('E-Mail').fill(email);
		await page.getByLabel('Passwort').fill(PASSWORT);
		await page.getByRole('button', { name: 'Anmelden' }).click();
		await warteAuf(page, '/rechner');
		await expect(page.getByRole('heading', { name: 'Schnellrechner' })).toBeVisible();
	});
});

test.describe('Aufgaben aus dem Usability-Test', () => {
	test.beforeEach(async ({ page, baseURL }) => {
		await registriere(page.request, /** @type {string} */ (baseURL));
	});

	test('A1: neues Werk «Abendrot» 50 × 70 cm, Rahmen CHF 80 → CHF 980', async ({ page }) => {
		await oeffne(page, '/werke/neu');
		await page.getByLabel('Titel').fill('Abendrot');
		await page.getByLabel('Breite (cm)').fill('50');
		await page.getByLabel('Höhe (cm)').fill('70');
		await page.getByRole('button', { name: 'Weiter zum Preis' }).click();

		await expect(page.getByRole('heading', { name: 'Preis berechnen' })).toBeVisible();
		await page.getByLabel('Material und Rahmen (CHF)').fill('80');
		await expect(page.getByRole('definition').last()).toHaveText('CHF 980');
		await page.getByRole('button', { name: 'Preis übernehmen und speichern' }).click();

		await warteAuf(page, /\/werke\/[0-9a-f]{24}\?meldung=gespeichert$/);
		await expect(page.getByRole('heading', { name: 'Abendrot' })).toBeVisible();
		await expect(page.getByText('CHF 980', { exact: true })).toBeVisible();
		await oeffne(page, '/');
		await expect(page.getByRole('link', { name: /^Abendrot/ })).toContainText('CHF 980');
	});

	test('A2: «Stille Stunde» als verkauft markieren und wieder verfügbar machen', async ({
		page,
		baseURL
	}) => {
		const ids = await beispieldaten(page, /** @type {string} */ (baseURL));
		await oeffne(page, `/werke/${ids['Stille Stunde']}`);
		await page.getByRole('button', { name: 'Als verkauft' }).click();
		const dialog = page.getByRole('dialog', { name: 'Als verkauft markieren?' });
		await expect(dialog).toBeVisible();
		await dialog.getByRole('button', { name: 'Bestätigen' }).click();

		await warteAuf(page, '/');
		await expect(page.getByRole('status')).toContainText(
			'«Stille Stunde» ist als verkauft markiert'
		);
		await expect(page.getByRole('link', { name: /^Stille Stunde/ })).toContainText('Verkauft');

		await page.getByRole('link', { name: /^Stille Stunde/ }).click();
		await warteAuf(page, new RegExp(`/werke/${ids['Stille Stunde']}$`));
		await page.getByRole('button', { name: 'Wieder verfügbar' }).click();
		await warteAuf(page, /meldung=verfuegbar/);
		await expect(page.locator('main')).toContainText('Verfügbar');
		await expect(page.getByRole('button', { name: 'Als verkauft' })).toBeVisible();
	});

	test('A2b: Verkauf direkt in der Meldung rückgängig machen (Wunsch TP2, Befund U4)', async ({
		page,
		baseURL
	}) => {
		const ids = await beispieldaten(page, /** @type {string} */ (baseURL));
		await oeffne(page, `/werke/${ids['Stille Stunde']}`);
		await page.getByRole('button', { name: 'Als verkauft' }).click();
		await page.getByRole('dialog').getByRole('button', { name: 'Bestätigen' }).click();
		await warteAuf(page, '/');

		await page.getByRole('status').getByRole('button', { name: 'Rückgängig' }).click();
		await expect(page.getByRole('status')).toContainText(
			'Verkauf von «Stille Stunde» rückgängig gemacht'
		);
		await expect(page.getByRole('link', { name: /^Stille Stunde/ })).toContainText('Verfügbar');
		await expect(page.getByText('5 Werke · 3 verfügbar')).toBeVisible();
	});

	test('A3: Schnellrechner 40 × 40 cm + CHF 50 → CHF 650, Faktor 10 → CHF 850', async ({
		page
	}) => {
		await oeffne(page, '/rechner');
		await page.getByLabel('Breite (cm)').fill('40');
		await page.getByLabel('Höhe (cm)').fill('40');
		await page.getByLabel('Material und Rahmen (CHF)').fill('50');
		await expect(page.locator('main')).toContainText('CHF 650');
		await page.getByRole('slider', { name: 'Künstlerfaktor' }).fill('10');
		await expect(page.locator('main')).toContainText('CHF 850');
		await expect(page.getByRole('status')).toContainText('10');
	});

	test('A4: nur verfügbare Werke anzeigen', async ({ page, baseURL }) => {
		await beispieldaten(page, /** @type {string} */ (baseURL));
		await page.getByRole('link', { name: 'Verfügbar 3' }).click();
		await warteAuf(page, '/?status=verfuegbar');
		await expect(page.locator('main li')).toHaveCount(3);
		await expect(page.locator('main li', { hasText: 'Verkauft' })).toHaveCount(0);
		await expect(page.getByRole('link', { name: 'Verfügbar 3' })).toHaveAttribute(
			'aria-current',
			/page|true/
		);
	});
});

test.describe('Werke verwalten', () => {
	test.beforeEach(async ({ page, baseURL }) => {
		await registriere(page.request, /** @type {string} */ (baseURL));
	});

	test('Werk bearbeiten rechnet den Preis neu', async ({ page, baseURL }) => {
		const ids = await beispieldaten(page, /** @type {string} */ (baseURL));
		await oeffne(page, `/werke/${ids['Fragment III']}/bearbeiten`);
		await page.getByLabel('Breite (cm)').fill('40');
		await page.getByRole('button', { name: 'Weiter zum Preis' }).click();
		// (40 + 40) × 8 + 40 = 680
		await expect(page.getByRole('definition').last()).toHaveText('CHF 680');
		await page.getByRole('button', { name: /speichern/i }).click();
		await warteAuf(page, /meldung=aktualisiert/);
		await expect(page.getByText('CHF 680', { exact: true })).toBeVisible();
	});

	test('Werk löschen mit Bestätigung', async ({ page, baseURL }) => {
		const ids = await beispieldaten(page, /** @type {string} */ (baseURL));
		await oeffne(page, `/werke/${ids['Morgenlicht']}`);
		await page.getByRole('button', { name: 'Werk löschen' }).click();
		const dialog = page.getByRole('dialog');
		await dialog.getByRole('button', { name: 'Abbrechen' }).click();
		await expect(dialog).toBeHidden();

		await page.getByRole('button', { name: 'Werk löschen' }).click();
		await dialog.getByRole('button', { name: /löschen/i }).click();
		await warteAuf(page, '/');
		await expect(page.getByRole('status')).toContainText('«Morgenlicht» wurde gelöscht');
		await expect(page.locator('main li')).toHaveCount(4);
		await expect(page.getByRole('link', { name: /^Morgenlicht/ })).toHaveCount(0);
	});

	test('Foto hochladen: wird verkleinert, gespeichert und angezeigt', async ({ page }) => {
		await oeffne(page, '/werke/neu');
		await page.locator('input[name="bild"]').setInputFiles({
			name: 'atelier.png',
			mimeType: 'image/png',
			buffer: PNG
		});
		await expect(page.locator('main img').first()).toBeVisible();
		await page.getByLabel('Titel').fill('Mit Foto');
		await page.getByLabel('Breite (cm)').fill('20');
		await page.getByLabel('Höhe (cm)').fill('30');
		await page.getByRole('button', { name: 'Weiter zum Preis' }).click();
		await page.getByRole('button', { name: 'Preis übernehmen und speichern' }).click();
		await warteAuf(page, /meldung=gespeichert/);

		const bild = page.locator('main img[src^="/bilder/"]').first();
		await expect(bild).toBeVisible();
		expect(await bild.evaluate((/** @type {HTMLImageElement} */ i) => i.naturalWidth)).toBe(1);
		const antwort = await page.request.get(String(await bild.getAttribute('src')));
		expect(antwort.status()).toBe(200);
		// converted in the browser to JPEG before upload
		expect(antwort.headers()['content-type']).toBe('image/jpeg');
	});

	test('falsche Eingaben zeigen verständliche Fehlermeldungen', async ({ page }) => {
		await oeffne(page, '/werke/neu');
		await page.getByLabel('Breite (cm)').fill('abc');
		await page.getByLabel('Höhe (cm)').fill('0');
		await page.getByRole('button', { name: 'Weiter zum Preis' }).click();
		await expect(page.getByRole('heading', { name: 'Neues Werk' })).toBeVisible();
		await expect(page.getByLabel('Titel')).toHaveAttribute('aria-invalid', 'true');
		await expect(page.getByLabel('Breite (cm)')).toHaveAttribute('aria-invalid', 'true');
		await expect(page.getByLabel('Höhe (cm)')).toHaveAttribute('aria-invalid', 'true');
	});
});

test.describe('Einstellungen', () => {
	test.beforeEach(async ({ page, baseURL }) => {
		await registriere(page.request, /** @type {string} */ (baseURL));
	});

	test('Dunkelmodus wird gespeichert und nach dem Neuladen sofort angewendet', async ({ page }) => {
		await oeffne(page, '/einstellungen');
		await page.getByText('Dunkel', { exact: true }).click();
		await expect(page.locator('html')).toHaveAttribute('data-design', 'dunkel');
		await page.reload();
		await expect(page.locator('html')).toHaveAttribute('data-design', 'dunkel');
		const hell = await page.evaluate(() => {
			const [r, g, b] = getComputedStyle(document.body).backgroundColor.match(/\d+/g) ?? [];
			return (Number(r) + Number(g) + Number(b)) / 3;
		});
		expect(hell).toBeLessThan(60);
	});

	test('Sprache Englisch übersetzt die Oberfläche und setzt lang="en"', async ({ page }) => {
		await oeffne(page, '/einstellungen');
		await page.getByText('English', { exact: true }).click();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings');
		await expect(page.locator('html')).toHaveAttribute('lang', 'en');
		await oeffne(page, '/rechner');
		await expect(page.getByLabel('Width (cm)')).toBeVisible();
	});

	test('Abmelden beendet die Sitzung', async ({ page }) => {
		await oeffne(page, '/einstellungen');
		await page.getByRole('button', { name: 'Abmelden' }).click();
		await warteAuf(page, '/login');
		await page.goto('/');
		await expect(page).toHaveURL('/login');
	});
});

test.describe('Wünsche aus dem Usability-Test', () => {
	test.beforeEach(async ({ page, baseURL }) => {
		await registriere(page.request, /** @type {string} */ (baseURL));
	});

	test('TP2: Beschreibung mit Zeilenumbruch wird auf der Detailseite gezeigt', async ({ page }) => {
		await oeffne(page, '/werke/neu');
		await page.getByLabel('Titel').fill('Nebelmeer');
		await page.getByLabel('Breite (cm)').fill('40');
		await page.getByLabel('Höhe (cm)').fill('50');
		await page.getByLabel('Beschreibung').fill('Gemalt auf dem Randen.\nGeschenk für Mama?');
		await page.getByRole('button', { name: 'Weiter zum Preis' }).click();
		await page.getByRole('button', { name: 'Preis übernehmen und speichern' }).click();
		await warteAuf(page, /meldung=gespeichert/);
		const text = page.locator('main section', { hasText: 'Beschreibung' }).locator('p');
		await expect(text).toHaveText('Gemalt auf dem Randen.\nGeschenk für Mama?');
		expect(await text.evaluate((p) => p.getBoundingClientRect().height)).toBeGreaterThan(30);
	});

	test('TP2: reservieren, verkaufen, rückgängig zurück zu «reserviert», Reservierung aufheben', async ({
		page,
		baseURL
	}) => {
		const ids = await beispieldaten(page, /** @type {string} */ (baseURL));
		await oeffne(page, `/werke/${ids['Fragment III']}`);
		await page.getByRole('button', { name: 'Reservieren' }).click();
		await warteAuf(page, /meldung=reserviert/);
		await expect(page.locator('main .titelzeile')).toContainText('Reserviert');

		await page.getByRole('button', { name: 'Als verkauft' }).click();
		await page.getByRole('dialog').getByRole('button', { name: 'Bestätigen' }).click();
		await warteAuf(page, '/');
		await page.getByRole('status').getByRole('button', { name: 'Rückgängig' }).click();
		await expect(page.getByRole('status')).toContainText('rückgängig gemacht');
		await expect(page.getByRole('link', { name: /^Fragment III/ })).toContainText('Reserviert');
		await page.getByRole('link', { name: 'Reserviert 1' }).click();
		await warteAuf(page, '/?status=reserviert');
		await expect(page.locator('main li')).toHaveCount(1);

		await page.getByRole('link', { name: /^Fragment III/ }).click();
		await page.getByRole('button', { name: 'Reservierung aufheben' }).click();
		await warteAuf(page, /meldung=freigegeben/);
		await expect(page.locator('main .titelzeile')).toContainText('Verfügbar');
	});

	test('TP2 + TP1: geplantes Werk mit Versand aus dem Rechner, danach fertig melden', async ({
		page
	}) => {
		await oeffne(page, '/rechner');
		await page.getByLabel('Breite (cm)').fill('40');
		await page.getByLabel('Höhe (cm)').fill('30');
		await page.getByLabel('Material und Rahmen (CHF)').fill('60');
		await page.getByLabel('Versand (CHF)').fill('25');
		// (40 + 30) × 7.5 + 60 = 585 → 585 (rounded to 5), with shipping 610
		await expect(page.locator('main dl')).toContainText('Preis mit Versand');
		await expect(page.locator('main dl')).toContainText('CHF 610');
		await page.getByRole('link', { name: 'Als geplantes Werk speichern' }).click();
		await warteAuf(page, /\/werke\/neu\?.*stand=geplant/);

		await expect(page.getByRole('radio', { name: 'Geplant / Auftrag' })).toBeChecked();
		await page.getByLabel('Titel').fill('Auftrag Keller');
		await page.getByRole('button', { name: 'Weiter zum Preis' }).click();
		await expect(page.getByLabel('Versand (CHF)')).toHaveValue('25');
		await page.getByRole('button', { name: 'Preis übernehmen und speichern' }).click();
		await warteAuf(page, /meldung=gespeichert/);
		await expect(page.locator('main .titelzeile')).toContainText('Geplant');
		await expect(page.locator('main')).toContainText('Versand CHF 25 · mit Versand CHF 610');

		await page.getByRole('button', { name: 'Als fertig' }).click();
		await warteAuf(page, /meldung=fertig/);
		await expect(page.locator('main .titelzeile')).toContainText('Verfügbar');
	});

	test('TP1–TP3: Hinweis erklärt den Künstlerfaktor, der Regler ist damit verknüpft', async ({
		page
	}) => {
		for (const pfad of ['/rechner', '/werke/neu', '/einstellungen']) {
			await oeffne(page, pfad);
			if (pfad === '/werke/neu') {
				// the slider is on step 2
				await page.getByLabel('Titel').fill('Abendrot');
				await page.getByLabel('Breite (cm)').fill('50');
				await page.getByLabel('Höhe (cm)').fill('70');
				await page.getByRole('button', { name: 'Weiter zum Preis' }).click();
			}
			const regler = page.getByRole('slider').first();
			await expect(regler).toHaveAccessibleDescription(/Erfahrung und Bekanntheit/);
			await expect(page.getByText(/nicht für den Aufwand pro Werk/)).toBeVisible();
		}
	});

	test('TP1: Währung USD in den Einstellungen gilt im Rechner', async ({ page }) => {
		await oeffne(page, '/einstellungen');
		await page.getByLabel('Währung').selectOption('USD');
		await page.getByRole('button', { name: 'Speichern' }).click();
		await expect(page.getByText('Einstellungen gespeichert')).toBeVisible();
		await oeffne(page, '/rechner');
		await page.getByLabel('Breite (cm)').fill('40');
		await page.getByLabel('Höhe (cm)').fill('40');
		await expect(page.getByLabel('Material und Rahmen (USD)')).toBeVisible();
		await expect(page.locator('main')).toContainText('USD 600');
	});
});
