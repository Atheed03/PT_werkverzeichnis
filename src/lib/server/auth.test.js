import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import { frischeDb, schliesseDb } from './test-datenbank.js';
import { tokenHash } from './passwort.js';

const speicher = vi.hoisted(() => ({ db: /** @type {any} */ (null) }));
vi.mock('./db.js', () => ({ getDb: async () => speicher.db }));

const { registriere, anmelden, erstelleSession, ladeSession, abmelden, SESSION_TAGE } =
	await import('./auth.js');

const KONTO = { name: 'Kia', email: 'kia@example.ch', passwort: 'pinsel-2026' };

beforeEach(async () => {
	speicher.db = await frischeDb();
});
afterAll(schliesseDb);

describe('registriere', () => {
	it('legt ein Konto an und speichert nur einen Hash des Passworts', async () => {
		const id = await registriere(KONTO);
		expect(id).toMatch(/^[0-9a-f]{24}$/);
		const gespeichert = await speicher.db.collection('benutzer').findOne({ email: KONTO.email });
		expect(gespeichert.passwortHash).toMatch(/^scrypt\$/);
		expect(JSON.stringify(gespeichert)).not.toContain(KONTO.passwort);
	});

	it('lehnt eine bereits verwendete E-Mail ab', async () => {
		await registriere(KONTO);
		expect(await registriere({ ...KONTO, name: 'Doppelt' })).toBeNull();
	});

	it('liefert null, wenn der eindeutige Index gleichzeitig zuschlägt (Fehler 11000)', async () => {
		speicher.db = {
			collection: () => ({
				findOne: async () => null,
				insertOne: async () => {
					throw Object.assign(new Error('E11000 duplicate key'), { code: 11000 });
				}
			})
		};
		expect(await registriere(KONTO)).toBeNull();
	});

	it('gibt andere Datenbankfehler weiter', async () => {
		speicher.db = {
			collection: () => ({
				findOne: async () => null,
				insertOne: async () => {
					throw new Error('Verbindung verloren');
				}
			})
		};
		await expect(registriere(KONTO)).rejects.toThrow('Verbindung verloren');
	});
});

describe('anmelden', () => {
	it('liefert die ID bei richtigem Passwort', async () => {
		const id = await registriere(KONTO);
		expect(await anmelden(KONTO.email, KONTO.passwort)).toBe(id);
	});

	it('liefert null bei falschem Passwort oder unbekannter E-Mail', async () => {
		await registriere(KONTO);
		expect(await anmelden(KONTO.email, 'falsch-falsch')).toBeNull();
		expect(await anmelden('niemand@example.ch', KONTO.passwort)).toBeNull();
	});
});

describe('Sessions', () => {
	it('erstellt eine Session, die zum Benutzer führt; in der DB liegt nur der Token-Hash', async () => {
		const id = await registriere(KONTO);
		const { token, ablauf } = await erstelleSession(/** @type {string} */ (id));
		const tage = (ablauf.getTime() - Date.now()) / 86_400_000;
		expect(tage).toBeCloseTo(SESSION_TAGE, 0);

		expect(await ladeSession(token)).toEqual({ id, name: 'Kia', email: KONTO.email });
		const sessions = speicher.db.collection('sessions');
		expect(await sessions.findOne({ _id: token })).toBeNull();
		expect(await sessions.findOne({ _id: tokenHash(token) })).not.toBeNull();
	});

	it('liefert null ohne Token oder mit erfundenem Token', async () => {
		expect(await ladeSession(undefined)).toBeNull();
		expect(await ladeSession('erfunden')).toBeNull();
	});

	it('löscht abgelaufene Sessions beim Laden', async () => {
		const id = /** @type {string} */ (await registriere(KONTO));
		const { token } = await erstelleSession(id);
		await speicher.db
			.collection('sessions')
			.updateOne({ _id: tokenHash(token) }, { $set: { ablauf: new Date(Date.now() - 1000) } });
		expect(await ladeSession(token)).toBeNull();
		expect(await speicher.db.collection('sessions').countDocuments()).toBe(0);
	});

	it('liefert null, wenn das Konto zur Session nicht mehr existiert', async () => {
		const { token } = await erstelleSession('0123456789abcdef01234567');
		expect(await ladeSession(token)).toBeNull();
	});

	it('abmelden macht das Token serverseitig ungültig', async () => {
		const id = /** @type {string} */ (await registriere(KONTO));
		const { token } = await erstelleSession(id);
		await abmelden(token);
		expect(await ladeSession(token)).toBeNull();
		await expect(abmelden(undefined)).resolves.toBeUndefined();
	});
});
