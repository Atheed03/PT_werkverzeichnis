import { describe, it, expect, vi } from 'vitest';

vi.mock('$app/env', () => ({ dev: false }));

const { setzeSessionCookie, sicheresZiel } = await import('./session-cookie.js');
const { benutzerId } = await import('./benutzer.js');

describe('setzeSessionCookie', () => {
	it('setzt das Cookie httpOnly, secure und SameSite=Lax mit Ablaufdatum', () => {
		const set = vi.fn();
		const ablauf = new Date('2027-01-10');
		setzeSessionCookie(/** @type {any} */ ({ set }), 'token-123', ablauf);
		expect(set).toHaveBeenCalledWith('session', 'token-123', {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: true,
			expires: ablauf
		});
	});
});

describe('sicheresZiel (Schutz vor Open Redirect)', () => {
	it.each([
		['/werke/abc', '/werke/abc'],
		['/rechner?breite=40', '/rechner?breite=40'],
		[null, '/'],
		['', '/'],
		['https://boese.example', '/'],
		['//boese.example', '/'],
		['javascript:alert(1)', '/'],
		['//[', '/']
	])('%j → %j', (ziel, erwartet) => {
		expect(sicheresZiel(ziel)).toBe(erwartet);
	});

	// Befund S1 (behoben): Browser lesen "/\" wie "//", Tabs und Zeilenumbrüche fallen weg.
	it.each([
		'/\\boese.example',
		'/\\/boese.example',
		'/\t/boese.example',
		'/\n/boese.example',
		'/%5Cboese.example/x'
	])('%j bleibt in der App (Befund S1)', (ziel) => {
		expect(new URL(sicheresZiel(ziel), 'https://app.example').host).toBe('app.example');
	});
});

describe('benutzerId', () => {
	it('liefert die ID der angemeldeten Person', () => {
		expect(benutzerId(/** @type {any} */ ({ user: { id: 'u1' } }))).toBe('u1');
	});

	it('wirft 401, wenn niemand angemeldet ist', () => {
		try {
			benutzerId(/** @type {any} */ ({ user: null }));
			expect.unreachable();
		} catch (e) {
			expect(e).toMatchObject({ status: 401 });
		}
	});
});
