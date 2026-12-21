import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import { frischeDb, schliesseDb } from './test-datenbank.js';

const speicher = vi.hoisted(() => ({ db: /** @type {any} */ (null) }));
vi.mock('./db.js', () => ({ getDb: async () => speicher.db }));

const {
	wartezeit,
	merkeFehlversuch,
	loescheFehlversuche,
	MAX_PRO_KONTO,
	MAX_PRO_IP,
	FENSTER_MINUTEN
} = await import('./bremse.js');

const T0 = new Date('2026-12-21T10:00:00Z');
/** @param {number} minuten */
const spaeter = (minuten) => new Date(T0.getTime() + minuten * 60_000);

beforeEach(async () => {
	speicher.db = await frischeDb();
});
afterAll(schliesseDb);

describe('Login-Bremse (Befund S2)', () => {
	it('lässt die ersten Fehlversuche zu und sperrt ab dem fünften', async () => {
		for (let i = 1; i < MAX_PRO_KONTO; i++) {
			await merkeFehlversuch('kia@example.ch', '1.1.1.1', T0);
			expect(await wartezeit('kia@example.ch', '1.1.1.1', T0)).toBe(0);
		}
		await merkeFehlversuch('kia@example.ch', '1.1.1.1', T0);
		expect(await wartezeit('kia@example.ch', '1.1.1.1', T0)).toBe(FENSTER_MINUTEN);
		expect(await wartezeit('kia@example.ch', '1.1.1.1', spaeter(10))).toBe(5);
	});

	it('gibt das Konto nach Ablauf des Zeitfensters wieder frei', async () => {
		for (let i = 0; i < MAX_PRO_KONTO; i++) await merkeFehlversuch('kia@example.ch', 'ip', T0);
		expect(await wartezeit('kia@example.ch', 'ip', spaeter(FENSTER_MINUTEN))).toBe(0);
		// a new failure after expiry starts a new window with count 1
		await merkeFehlversuch('kia@example.ch', 'ip', spaeter(FENSTER_MINUTEN + 1));
		expect(await wartezeit('kia@example.ch', 'ip', spaeter(FENSTER_MINUTEN + 1))).toBe(0);
	});

	it('sperrt nur das betroffene Konto, andere Konten bleiben offen', async () => {
		for (let i = 0; i < MAX_PRO_KONTO; i++) await merkeFehlversuch('kia@example.ch', 'ip', T0);
		expect(await wartezeit('jonas@example.ch', 'anderes-ip', T0)).toBe(0);
	});

	it('bremst auch viele Versuche mit verschiedenen E-Mails von derselben IP', async () => {
		for (let i = 0; i < MAX_PRO_IP; i++) await merkeFehlversuch(`a${i}@example.ch`, '6.6.6.6', T0);
		expect(await wartezeit('neu@example.ch', '6.6.6.6', T0)).toBeGreaterThan(0);
		expect(await wartezeit('neu@example.ch', '7.7.7.7', T0)).toBe(0);
	});

	it('setzt den Zähler des Kontos nach erfolgreicher Anmeldung zurück', async () => {
		for (let i = 0; i < MAX_PRO_KONTO - 1; i++) await merkeFehlversuch('kia@example.ch', 'ip', T0);
		await loescheFehlversuche('kia@example.ch');
		await merkeFehlversuch('kia@example.ch', 'ip', T0);
		expect(await wartezeit('kia@example.ch', 'ip', T0)).toBe(0);
	});
});
