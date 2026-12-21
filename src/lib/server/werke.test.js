import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import { frischeDb, schliesseDb } from './test-datenbank.js';

// Whitebox: the service runs against the in-memory database instead of MongoDB.
const speicher = vi.hoisted(() => ({ db: /** @type {any} */ (null) }));
vi.mock('./db.js', () => ({ getDb: async () => speicher.db }));

const {
	listeWerke,
	zaehleWerke,
	ladeWerk,
	erstelleWerk,
	aktualisiereWerk,
	setzeStatus,
	loescheWerk,
	ladeEinstellungen,
	speichereEinstellungen,
	ladeBeispieldaten,
	STANDARD_EINSTELLUNGEN
} = await import('./werke.js');
const { speichereBild, ladeBild } = await import('./bilder.js');
const { passtZumTyp } = await import('#lib/bild.js');

const KIA = 'user-kia';
const JONAS = 'user-jonas';

/** @param {Partial<import('#lib/validierung.js').WerkDaten>} [x] */
const daten = (x = {}) => ({
	titel: 'Abendrot',
	technik: 'Acryl',
	breite: 50,
	hoehe: 70,
	jahr: 2026,
	faktor: 7.5,
	material: 80,
	versand: 0,
	beschreibung: '',
	...x
});

const bildDatei = () => new File([new Uint8Array([1, 2, 3])], 'a.png', { type: 'image/png' });

beforeEach(async () => {
	speicher.db = await frischeDb();
});
afterAll(schliesseDb);

describe('erstelleWerk / ladeWerk', () => {
	it('berechnet den Preis beim Speichern: (50 + 70) × 7.5 + 80 = 980', async () => {
		const id = await erstelleWerk(KIA, daten());
		const werk = await ladeWerk(KIA, id);
		expect(werk).toMatchObject({ titel: 'Abendrot', preis: 980, status: 'verfuegbar' });
		expect(werk?.verkauftAm).toBeNull();
		expect(werk?.bildId).toBeNull();
	});

	it('speichert Beschreibung und Versand und kann als «geplant» starten (Wünsche TP1/TP2)', async () => {
		const id = await erstelleWerk(
			KIA,
			daten({ titel: 'Auftrag Keller', beschreibung: 'Balkonblick', versand: 25 }),
			null,
			'geplant'
		);
		expect(await ladeWerk(KIA, id)).toMatchObject({
			status: 'geplant',
			beschreibung: 'Balkonblick',
			versand: 25,
			preis: 980
		});
	});

	it('liefert für ältere Werke ohne neue Felder sinnvolle Standardwerte', async () => {
		const { insertedId } = await speicher.db.collection('werke').insertOne({
			titel: 'Alt',
			breite: 1,
			hoehe: 1,
			faktor: 3,
			preis: 6,
			status: 'verfuegbar',
			userId: KIA,
			erstelltAm: new Date()
		});
		expect(await ladeWerk(KIA, String(insertedId))).toMatchObject({
			beschreibung: '',
			versand: 0,
			material: 0,
			technik: ''
		});
	});

	it('verwendet die Rundung aus den Einstellungen', async () => {
		await speichereEinstellungen(KIA, { standardfaktor: 7.5, waehrung: 'CHF', rundung: 50 });
		const id = await erstelleWerk(KIA, daten({ material: 63 }));
		// 900 + 63 = 963 → auf 50 gerundet = 950
		expect((await ladeWerk(KIA, id))?.preis).toBe(950);
	});

	it('gibt null zurück für Werke einer anderen Person (kein Zugriff über fremde IDs)', async () => {
		const id = await erstelleWerk(KIA, daten());
		expect(await ladeWerk(JONAS, id)).toBeNull();
	});

	it.each(['', 'abc', '123', '{"$ne":null}', '../../etc/passwd'])(
		'gibt null zurück für ungültige ID %j',
		async (id) => {
			expect(await ladeWerk(KIA, id)).toBeNull();
		}
	);
});

describe('listeWerke / zaehleWerke', () => {
	it('liefert nur eigene Werke, neueste zuerst, optional nach Status gefiltert', async () => {
		// only fake the clock: the MongoDB driver needs real timers
		vi.useFakeTimers({ toFake: ['Date'] });
		vi.setSystemTime(new Date('2026-12-01'));
		const a = await erstelleWerk(KIA, daten({ titel: 'A' }));
		vi.setSystemTime(new Date('2026-12-02'));
		await erstelleWerk(KIA, daten({ titel: 'B' }));
		await erstelleWerk(JONAS, daten({ titel: 'Fremd' }));
		vi.useRealTimers();
		await setzeStatus(KIA, a, 'verkauft', '2026-12-03');

		expect((await listeWerke(KIA)).map((w) => w.titel)).toEqual(['B', 'A']);
		expect((await listeWerke(KIA, 'verkauft')).map((w) => w.titel)).toEqual(['A']);
		expect((await listeWerke(KIA, 'verfuegbar')).map((w) => w.titel)).toEqual(['B']);
		expect(await zaehleWerke(KIA)).toEqual({
			alle: 2,
			geplant: 0,
			verfuegbar: 1,
			reserviert: 0,
			verkauft: 1
		});
		expect(await zaehleWerke('niemand')).toMatchObject({ alle: 0, verfuegbar: 0, verkauft: 0 });
	});
});

describe('aktualisiereWerk', () => {
	it('rechnet den Preis neu und behält das Foto, wenn keines mitgeschickt wird', async () => {
		const bildId = await speichereBild(KIA, bildDatei());
		const id = await erstelleWerk(KIA, daten(), bildId);
		expect(await aktualisiereWerk(KIA, id, daten({ breite: 60 }))).toBe(true);
		const werk = await ladeWerk(KIA, id);
		expect(werk?.preis).toBe(1055); // (60 + 70) × 7.5 + 80 = 1055
		expect(werk?.bildId).toBe(bildId);
	});

	it('löscht das alte Foto, wenn es ersetzt wird', async () => {
		const alt = await speichereBild(KIA, bildDatei());
		const neu = await speichereBild(KIA, bildDatei());
		const id = await erstelleWerk(KIA, daten(), alt);
		await aktualisiereWerk(KIA, id, daten(), { bildId: neu });
		expect((await ladeWerk(KIA, id))?.bildId).toBe(neu);
		expect(await ladeBild(KIA, alt)).toBeNull();
		expect(await ladeBild(KIA, neu)).not.toBeNull();
	});

	it('entfernt das Foto mit bildId null', async () => {
		const alt = await speichereBild(KIA, bildDatei());
		const id = await erstelleWerk(KIA, daten(), alt);
		await aktualisiereWerk(KIA, id, daten(), { bildId: null });
		expect((await ladeWerk(KIA, id))?.bildId).toBeNull();
		expect(await ladeBild(KIA, alt)).toBeNull();
	});

	it('ändert keine fremden oder unbekannten Werke', async () => {
		const id = await erstelleWerk(KIA, daten());
		expect(await aktualisiereWerk(JONAS, id, daten({ titel: 'gehackt' }))).toBe(false);
		expect(await aktualisiereWerk(KIA, 'kaputt', daten())).toBe(false);
		expect((await ladeWerk(KIA, id))?.titel).toBe('Abendrot');
	});
});

describe('setzeStatus', () => {
	it('durchläuft geplant → verfügbar → reserviert → verkauft', async () => {
		const id = await erstelleWerk(KIA, daten(), null, 'geplant');
		for (const status of /** @type {const} */ (['verfuegbar', 'reserviert'])) {
			expect(await setzeStatus(KIA, id, status)).toBe(true);
			expect((await ladeWerk(KIA, id))?.status).toBe(status);
		}
		await setzeStatus(KIA, id, 'verkauft', '2026-12-20');
		expect(await zaehleWerke(KIA)).toMatchObject({ verkauft: 1, reserviert: 0, geplant: 0 });
	});

	it('setzt verkauft mit Datum und wieder verfügbar ohne Datum', async () => {
		const id = await erstelleWerk(KIA, daten());
		expect(await setzeStatus(KIA, id, 'verkauft', '2026-12-16')).toBe(true);
		expect(await ladeWerk(KIA, id)).toMatchObject({
			status: 'verkauft',
			verkauftAm: '2026-12-16'
		});
		expect(await setzeStatus(KIA, id, 'verfuegbar', '2026-12-16')).toBe(true);
		expect(await ladeWerk(KIA, id)).toMatchObject({ status: 'verfuegbar', verkauftAm: null });
	});

	it('ändert den Status fremder Werke nicht', async () => {
		const id = await erstelleWerk(KIA, daten());
		expect(await setzeStatus(JONAS, id, 'verkauft', '2026-12-16')).toBe(false);
		expect(await setzeStatus(KIA, 'kaputt', 'verkauft')).toBe(false);
		expect((await ladeWerk(KIA, id))?.status).toBe('verfuegbar');
	});
});

describe('loescheWerk', () => {
	it('löscht das Werk und sein Foto', async () => {
		const bildId = await speichereBild(KIA, bildDatei());
		const id = await erstelleWerk(KIA, daten(), bildId);
		expect(await loescheWerk(KIA, id)).toBe(true);
		expect(await ladeWerk(KIA, id)).toBeNull();
		expect(await ladeBild(KIA, bildId)).toBeNull();
	});

	it('löscht keine fremden oder unbekannten Werke', async () => {
		const id = await erstelleWerk(KIA, daten());
		expect(await loescheWerk(JONAS, id)).toBe(false);
		expect(await loescheWerk(KIA, 'kaputt')).toBe(false);
		expect(await ladeWerk(KIA, id)).not.toBeNull();
	});
});

describe('Einstellungen', () => {
	it('liefert Standardwerte für neue Konten', async () => {
		expect(await ladeEinstellungen(KIA)).toEqual(STANDARD_EINSTELLUNGEN);
	});

	it('speichert pro Person (Upsert) und überschreibt beim zweiten Speichern', async () => {
		await speichereEinstellungen(KIA, { standardfaktor: 9, waehrung: 'EUR', rundung: 10 });
		await speichereEinstellungen(KIA, { standardfaktor: 10, waehrung: 'EUR', rundung: 10 });
		expect(await ladeEinstellungen(KIA)).toEqual({
			standardfaktor: 10,
			waehrung: 'EUR',
			rundung: 10
		});
		expect(await ladeEinstellungen(JONAS)).toEqual(STANDARD_EINSTELLUNGEN);
	});
});

describe('ladeBeispieldaten', () => {
	it('lädt fünf Beispielwerke, aber nur in ein leeres Verzeichnis', async () => {
		expect(await ladeBeispieldaten(KIA)).toBe(5);
		expect(await ladeBeispieldaten(KIA)).toBe(0);
		const werke = await listeWerke(KIA);
		expect(werke.map((w) => w.titel)).toEqual([
			'Morgenlicht',
			'Rheinufer',
			'Stille Stunde',
			'Fragment III',
			'Seeblick (Auftrag)'
		]);
		expect(await zaehleWerke(KIA)).toMatchObject({
			alle: 5,
			verfuegbar: 3,
			verkauft: 1,
			geplant: 1
		});
		expect(werke.every((w) => w.beschreibung.length > 0)).toBe(true);
		expect(werke.find((w) => w.titel === 'Rheinufer')?.status).toBe('verkauft');
		// Stille Stunde: (80 + 100) × 7 + 150 = 1410
		expect(werke.find((w) => w.titel === 'Stille Stunde')?.preis).toBe(1410);
	});

	it('legt zu jedem Beispielwerk ein echtes Bild an (Befund U5)', async () => {
		await ladeBeispieldaten(KIA);
		for (const werk of await listeWerke(KIA)) {
			const bild = await ladeBild(KIA, /** @type {string} */ (werk.bildId));
			expect(bild?.typ, werk.titel).toBe('image/jpeg');
			expect(passtZumTyp(/** @type {Uint8Array} */ (bild?.daten), 'image/jpeg')).toBe(true);
		}
	});

	it('lädt keine Beispiele, wenn schon ein eigenes Werk existiert', async () => {
		await erstelleWerk(KIA, daten());
		expect(await ladeBeispieldaten(KIA)).toBe(0);
		expect(await zaehleWerke(KIA)).toMatchObject({ alle: 1 });
	});
});
