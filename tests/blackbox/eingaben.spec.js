import { test, expect } from '@playwright/test';
import { aktion, registriere, neueEmail, PASSWORT } from '../hilfen.js';

// Blackbox: only the specification is used (fields, allowed ranges, expected
// messages), not the code. Test cases come from equivalence classes and
// boundary values and are sent over HTTP like the browser does.
// Each row: [id, input, expected error key or 'ok'].

const JAHR = new Date().getFullYear();

/** @param {Date} d */
const iso = (d) =>
	`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const HEUTE = iso(new Date());
const MORGEN = iso(new Date(Date.now() + 86_400_000));

const GUELTIGES_WERK = {
	titel: 'Abendrot',
	technik: 'Acryl',
	breite: '50',
	hoehe: '70',
	jahr: String(JAHR),
	faktor: '7.5',
	material: '80'
};

/** @type {Array<[string, Record<string, string>, string]>} */
const WERK = [
	['W01 Titel leer', { titel: '' }, 'f.titel_leer'],
	['W02 Titel nur Leerzeichen', { titel: '   ' }, 'f.titel_leer'],
	['W03 Titel 1 Zeichen (untere Grenze)', { titel: 'A' }, 'ok'],
	['W04 Titel 80 Zeichen (obere Grenze)', { titel: 'x'.repeat(80) }, 'ok'],
	['W05 Titel 81 Zeichen', { titel: 'x'.repeat(81) }, 'f.titel_lang'],
	['W06 Breite leer', { breite: '' }, 'f.breite_leer'],
	['W07 Breite Text', { breite: 'abc' }, 'f.breite_zahl'],
	['W08 Breite 0', { breite: '0' }, 'f.breite_bereich'],
	['W09 Breite negativ', { breite: '-5' }, 'f.breite_bereich'],
	['W10 Breite 0.1 (kleinster positiver Wert)', { breite: '0.1' }, 'ok'],
	['W11 Breite 1000 (obere Grenze)', { breite: '1000' }, 'ok'],
	['W12 Breite 1000.1', { breite: '1000.1' }, 'f.breite_bereich'],
	['W13 Breite mit Komma 50,5', { breite: '50,5' }, 'ok'],
	['W14 Höhe 1001', { hoehe: '1001' }, 'f.hoehe_bereich'],
	['W15 Höhe 1e3 (Exponent)', { hoehe: '1e3' }, 'f.hoehe_zahl'],
	['W16 Jahr leer (optional)', { jahr: '' }, 'ok'],
	['W17 Jahr 1899', { jahr: '1899' }, 'f.jahr_bereich'],
	['W18 Jahr 1900 (untere Grenze)', { jahr: '1900' }, 'ok'],
	['W19 Jahr aktuelles Jahr (obere Grenze)', { jahr: String(JAHR) }, 'ok'],
	['W20 Jahr nächstes Jahr', { jahr: String(JAHR + 1) }, 'f.jahr_bereich'],
	['W21 Jahr mit Dezimalstelle', { jahr: '2020.5' }, 'f.jahr_bereich'],
	['W22 Faktor leer', { faktor: '' }, 'f.faktor_bereich'],
	['W23 Faktor 2.9', { faktor: '2.9' }, 'f.faktor_bereich'],
	['W24 Faktor 3 (untere Grenze)', { faktor: '3' }, 'ok'],
	['W25 Faktor 15 (obere Grenze)', { faktor: '15' }, 'ok'],
	['W26 Faktor 15.1', { faktor: '15.1' }, 'f.faktor_bereich'],
	['W27 Material leer (optional)', { material: '' }, 'ok'],
	['W28 Material −1', { material: '-1' }, 'f.material_bereich'],
	['W29 Material 0', { material: '0' }, 'ok'],
	['W30 Material 100 000 (obere Grenze)', { material: '100000' }, 'ok'],
	['W31 Material 100 001', { material: '100001' }, 'f.material_bereich'],
	['W34 Versand leer (optional)', { versand: '' }, 'ok'],
	['W35 Versand −1', { versand: '-1' }, 'f.versand_bereich'],
	['W36 Versand 10 000 (obere Grenze)', { versand: '10000' }, 'ok'],
	['W37 Versand 10 000.01', { versand: '10000.01' }, 'f.versand_bereich'],
	['W38 Beschreibung 1000 Zeichen (obere Grenze)', { beschreibung: 'b'.repeat(1000) }, 'ok'],
	['W39 Beschreibung 1001 Zeichen', { beschreibung: 'b'.repeat(1001) }, 'f.beschreibung_lang'],
	['W40 Stand «geplant»', { stand: 'geplant' }, 'ok'],
	['W41 Stand «verkauft» (nicht erlaubt, wird «verfügbar»)', { stand: 'verkauft' }, 'ok']
];

/** @type {Array<[string, string, string]>} */
const VERKAUFSDATUM = [
	['D01 heute', HEUTE, 'ok'],
	['D02 in der Vergangenheit', '2020-05-01', 'ok'],
	['D03 morgen', MORGEN, 'f.datum_zukunft'],
	['D04 leer', '', 'f.datum_ungueltig'],
	['D05 Schweizer Format', '16.12.2026', 'f.datum_ungueltig'],
	['D06 Monat 13', '2026-13-01', 'f.datum_ungueltig']
];

/** @type {Array<[string, Record<string, string>, string]>} */
const REGISTRIERUNG = [
	['R01 Name leer', { name: '' }, 'f.name_leer'],
	['R02 Name 60 Zeichen (obere Grenze)', { name: 'n'.repeat(60) }, 'ok'],
	['R03 Name 61 Zeichen', { name: 'n'.repeat(61) }, 'f.name_lang'],
	['R04 E-Mail ohne Domain', { email: 'kia@' }, 'f.email_ungueltig'],
	['R05 E-Mail ohne Endung', { email: 'kia@example' }, 'f.email_ungueltig'],
	['R06 E-Mail mit Leerzeichen', { email: 'k ia@example.ch' }, 'f.email_ungueltig'],
	['R07 Passwort 7 Zeichen', { passwort: '1234567' }, 'f.passwort_kurz'],
	['R08 Passwort 8 Zeichen (untere Grenze)', { passwort: '12345678' }, 'ok'],
	['R09 Passwort 200 Zeichen (obere Grenze)', { passwort: 'p'.repeat(200) }, 'ok'],
	['R10 Passwort 201 Zeichen', { passwort: 'p'.repeat(201) }, 'f.passwort_lang']
];

/** @type {Array<[string, Record<string, string>, string]>} */
const EINSTELLUNGEN = [
	['E01 Faktor 2.9', { standardfaktor: '2.9' }, 'f.faktor_bereich'],
	['E02 Faktor 3', { standardfaktor: '3' }, 'ok'],
	['E03 Faktor 15', { standardfaktor: '15' }, 'ok'],
	['E04 Faktor 15.1', { standardfaktor: '15.1' }, 'f.faktor_bereich'],
	['E05 Währung GBP (nicht angeboten)', { waehrung: 'GBP' }, 'f.waehrung'],
	['E08 Währung USD', { waehrung: 'USD' }, 'ok'],
	['E06 Rundung 7 (nicht angeboten)', { rundung: '7' }, 'f.rundung'],
	['E07 Rundung 1 (nicht runden)', { rundung: '1' }, 'ok']
];

/**
 * @param {{ type: string, data?: string }} res
 * @param {string} erwartet
 * @param {string} [erfolgTyp]
 */
function pruefe(res, erwartet, erfolgTyp = 'redirect') {
	if (erwartet === 'ok') {
		expect(res.type, JSON.stringify(res)).toBe(erfolgTyp);
	} else {
		expect(res.type).toBe('failure');
		expect(res.data).toContain(erwartet);
	}
}

test.describe('Werk erfassen (/werke/neu)', () => {
	for (const [id, eingabe, erwartet] of WERK) {
		test(`${id} → ${erwartet}`, async ({ request, baseURL }) => {
			await registriere(request, /** @type {string} */ (baseURL));
			const res = await aktion(request, /** @type {string} */ (baseURL), '/werke/neu', {
				...GUELTIGES_WERK,
				...eingabe
			});
			pruefe(res, erwartet);
		});
	}

	test('W32 gespeicherter Preis entspricht der Formel (50,5 + 70) × 7.5 + 80 → CHF 985', async ({
		page,
		baseURL
	}) => {
		await registriere(page.request, /** @type {string} */ (baseURL));
		const res = await aktion(page.request, /** @type {string} */ (baseURL), '/werke/neu', {
			...GUELTIGES_WERK,
			breite: '50,5'
		});
		await page.goto(String(res.location));
		await expect(page.getByText('CHF 985', { exact: true })).toBeVisible();
	});

	// Befund B1 (behoben, Regressionstest): Technik ist in der Oberfläche eine Auswahlliste, der Server nimmt aber jeden Text an.
	test('W33 Technik ausserhalb der Liste → abgelehnt (Befund B1)', async ({ request, baseURL }) => {
		await registriere(request, /** @type {string} */ (baseURL));
		const res = await aktion(request, /** @type {string} */ (baseURL), '/werke/neu', {
			...GUELTIGES_WERK,
			technik: 'x'.repeat(5000)
		});
		expect(res.type).toBe('failure');
	});
});

test.describe('Verkaufsdatum (/werke/[id]?/verkauft)', () => {
	/**
	 * @param {import('@playwright/test').APIRequestContext} request
	 * @param {string} baseURL
	 * @param {string} datum
	 */
	async function verkaufe(request, baseURL, datum) {
		await registriere(request, baseURL);
		const neu = await aktion(request, baseURL, '/werke/neu', GUELTIGES_WERK);
		const pfad = String(neu.location).split('?')[0];
		return aktion(request, baseURL, `${pfad}?/verkauft`, { verkauftAm: datum });
	}

	for (const [id, datum, erwartet] of VERKAUFSDATUM) {
		test(`${id} «${datum}» → ${erwartet}`, async ({ request, baseURL }) => {
			pruefe(await verkaufe(request, /** @type {string} */ (baseURL), datum), erwartet);
		});
	}

	// Befund B2 (behoben, Regressionstest): JavaScript macht aus dem 30. Februar still den 2. März.
	test('D07 «2026-02-30» (gibt es nicht) → abgelehnt (Befund B2)', async ({ request, baseURL }) => {
		pruefe(
			await verkaufe(request, /** @type {string} */ (baseURL), '2026-02-30'),
			'f.datum_ungueltig'
		);
	});
});

test.describe('Registrieren und Anmelden', () => {
	for (const [id, eingabe, erwartet] of REGISTRIERUNG) {
		test(`${id} → ${erwartet}`, async ({ request, baseURL }) => {
			const res = await aktion(request, /** @type {string} */ (baseURL), '/registrieren', {
				name: 'Kia',
				email: neueEmail(),
				passwort: PASSWORT,
				...eingabe
			});
			pruefe(res, erwartet);
		});
	}

	test('R11 gleiche E-Mail ein zweites Mal (auch in Grossbuchstaben) → f.email_vergeben', async ({
		playwright,
		baseURL
	}) => {
		const url = /** @type {string} */ (baseURL);
		const email = neueEmail();
		const a = await playwright.request.newContext({ baseURL: url });
		const b = await playwright.request.newContext({ baseURL: url });
		await registriere(a, url, { email });
		const res = await aktion(b, url, '/registrieren', {
			name: 'Doppelt',
			email: email.toUpperCase(),
			passwort: PASSWORT
		});
		pruefe(res, 'f.email_vergeben');
		await Promise.all([a.dispose(), b.dispose()]);
	});

	test('L01 Anmelden mit falschem Passwort → f.login_falsch', async ({ playwright, baseURL }) => {
		const url = /** @type {string} */ (baseURL);
		const konto = await playwright.request.newContext({ baseURL: url });
		const email = await registriere(konto, url);
		const gast = await playwright.request.newContext({ baseURL: url });
		pruefe(
			await aktion(gast, url, '/login', { email, passwort: 'falsch-falsch' }),
			'f.login_falsch'
		);
		pruefe(await aktion(gast, url, '/login', { email: '', passwort: '' }), 'f.email_leer');
		const ok = await aktion(gast, url, '/login', {
			email: ` ${email.toUpperCase()} `,
			passwort: PASSWORT
		});
		expect(ok, 'E-Mail wird getrimmt und klein geschrieben').toMatchObject({ type: 'redirect' });
		await Promise.all([konto.dispose(), gast.dispose()]);
	});
});

test.describe('Einstellungen (/einstellungen?/speichern)', () => {
	for (const [id, eingabe, erwartet] of EINSTELLUNGEN) {
		test(`${id} → ${erwartet}`, async ({ request, baseURL }) => {
			await registriere(request, /** @type {string} */ (baseURL));
			const res = await aktion(
				request,
				/** @type {string} */ (baseURL),
				'/einstellungen?/speichern',
				{
					standardfaktor: '7.5',
					waehrung: 'CHF',
					rundung: '5',
					...eingabe
				}
			);
			pruefe(res, erwartet, 'success');
		});
	}
});

test.describe('Status-Übergänge (/werke/[id])', () => {
	/** @type {Array<[string, string, string, string]>} */
	const UEBERGAENGE = [
		['T01 geplant → verkauft', 'geplant', 'verkauft', 'f.status'],
		['T02 geplant → reserviert', 'geplant', 'reserviert', 'f.status'],
		['T03 geplant → verfügbar (fertig)', 'geplant', 'verfuegbar', 'ok'],
		['T04 verfügbar → reserviert', 'verfuegbar', 'reserviert', 'ok'],
		['T05 verfügbar → verkauft', 'verfuegbar', 'verkauft', 'ok']
	];
	for (const [id, start, aktionName, erwartet] of UEBERGAENGE) {
		test(`${id} → ${erwartet}`, async ({ request, baseURL }) => {
			const url = /** @type {string} */ (baseURL);
			await registriere(request, url);
			const neu = await aktion(request, url, '/werke/neu', { ...GUELTIGES_WERK, stand: start });
			const pfad = String(neu.location).split('?')[0];
			const res = await aktion(request, url, `${pfad}?/${aktionName}`, { verkauftAm: HEUTE });
			if (erwartet === 'ok') expect(res.type).toBe('redirect');
			else pruefe(res, erwartet);
		});
	}

	test('T06 verkauft → reservieren ist nicht möglich', async ({ request, baseURL }) => {
		const url = /** @type {string} */ (baseURL);
		await registriere(request, url);
		const neu = await aktion(request, url, '/werke/neu', GUELTIGES_WERK);
		const pfad = String(neu.location).split('?')[0];
		await aktion(request, url, `${pfad}?/verkauft`, { verkauftAm: HEUTE });
		pruefe(await aktion(request, url, `${pfad}?/reserviert`), 'f.status');
	});
});
