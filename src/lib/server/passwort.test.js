import { describe, it, expect } from 'vitest';
import { hashPasswort, pruefePasswort, neuesToken, tokenHash } from './passwort.js';

describe('hashPasswort / pruefePasswort', () => {
	it('akzeptiert das richtige Passwort', async () => {
		const hash = await hashPasswort('geheim123');
		expect(await pruefePasswort('geheim123', hash)).toBe(true);
	});

	it('lehnt ein falsches Passwort ab', async () => {
		const hash = await hashPasswort('geheim123');
		expect(await pruefePasswort('Geheim123', hash)).toBe(false);
	});

	it('speichert das Passwort nicht im Klartext und verwendet ein Salt', async () => {
		const a = await hashPasswort('geheim123');
		const b = await hashPasswort('geheim123');
		expect(a).not.toContain('geheim123');
		expect(a).not.toBe(b);
	});

	it('lehnt ungültige gespeicherte Werte ab', async () => {
		expect(await pruefePasswort('x', 'kaputt')).toBe(false);
		expect(await pruefePasswort('x', '')).toBe(false);
	});
});

describe('Session-Token', () => {
	it('erzeugt zufällige Tokens', () => {
		expect(neuesToken()).not.toBe(neuesToken());
		expect(neuesToken().length).toBeGreaterThanOrEqual(43);
	});

	it('hasht Tokens stabil', () => {
		expect(tokenHash('abc')).toBe(tokenHash('abc'));
		expect(tokenHash('abc')).not.toBe('abc');
	});
});
