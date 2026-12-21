import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createMemoryDb } from './memory-db.js';
import { BILD_MAX_BYTES } from '#lib/bild.js';

const speicher = vi.hoisted(() => ({ db: /** @type {any} */ (null) }));
vi.mock('./db.js', () => ({ getDb: async () => speicher.db }));

const { speichereBild, ladeBild, loescheBild, bildAusFormular } = await import('./bilder.js');

const KIA = 'user-kia';
const JONAS = 'user-jonas';

/** @param {number} groesse @param {string} [typ] */
const datei = (groesse, typ = 'image/jpeg') =>
	new File([new Uint8Array(groesse).fill(7)], 'foto.jpg', { type: typ });

/** @param {Record<string, string | File>} felder */
function formular(felder) {
	const fd = new FormData();
	for (const [k, v] of Object.entries(felder)) fd.append(k, v);
	return fd;
}

beforeEach(() => {
	speicher.db = createMemoryDb();
});

describe('speichereBild / ladeBild', () => {
	it('liefert dieselben Bytes und denselben Typ zurück', async () => {
		const id = await speichereBild(KIA, datei(10, 'image/png'));
		const bild = await ladeBild(KIA, id);
		expect(bild?.typ).toBe('image/png');
		expect(Array.from(bild?.daten ?? [])).toEqual(new Array(10).fill(7));
	});

	it('liefert fremde Fotos und ungültige IDs nicht aus', async () => {
		const id = await speichereBild(KIA, datei(10));
		expect(await ladeBild(JONAS, id)).toBeNull();
		expect(await ladeBild(KIA, 'kaputt')).toBeNull();
	});
});

describe('loescheBild', () => {
	it('löscht nur eigene Fotos und ignoriert leere IDs', async () => {
		const id = await speichereBild(KIA, datei(10));
		await loescheBild(JONAS, id);
		expect(await ladeBild(KIA, id)).not.toBeNull();
		await loescheBild(KIA, null);
		await loescheBild(KIA, 'kaputt');
		await loescheBild(KIA, id);
		expect(await ladeBild(KIA, id)).toBeNull();
	});
});

describe('bildAusFormular', () => {
	it('speichert eine gültige Datei und liefert ihre ID', async () => {
		const res = await bildAusFormular(KIA, formular({ bild: datei(100) }));
		expect(res.bildId).toMatch(/^[0-9a-f]{24}$/);
	});

	it('lehnt falsche Formate ab (z. B. SVG mit Script)', async () => {
		const svg = new File(['<svg onload="alert(1)"/>'], 'x.svg', { type: 'image/svg+xml' });
		expect(await bildAusFormular(KIA, formular({ bild: svg }))).toEqual({
			fehler: 'f.bild_format'
		});
	});

	it('lehnt zu grosse Dateien ab (Grenzwert 5 MB)', async () => {
		expect(await bildAusFormular(KIA, formular({ bild: datei(BILD_MAX_BYTES + 1) }))).toEqual({
			fehler: 'f.bild_gross'
		});
		expect(
			(await bildAusFormular(KIA, formular({ bild: datei(BILD_MAX_BYTES) }))).bildId
		).toBeTruthy();
	});

	it('liefert bildId null zum Entfernen und {} zum Behalten', async () => {
		expect(await bildAusFormular(KIA, formular({ bildEntfernen: '1' }))).toEqual({ bildId: null });
		expect(await bildAusFormular(KIA, formular({}))).toEqual({});
		expect(await bildAusFormular(KIA, formular({ bild: datei(0) }))).toEqual({});
	});
});
