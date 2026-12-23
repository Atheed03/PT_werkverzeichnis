import { describe, it, expect } from 'vitest';
import { setzeMeldung, holeMeldung } from './meldung.js';

/** Minimal cookie jar like SvelteKit's `cookies`. */
function keksdose(/** @type {Record<string, string>} */ start = {}) {
	const werte = { ...start };
	const optionen = /** @type {Record<string, any>} */ ({});
	return {
		werte,
		optionen,
		get: (/** @type {string} */ n) => werte[n],
		set: (/** @type {string} */ n, /** @type {string} */ v, /** @type {any} */ o) => {
			werte[n] = v;
			optionen[n] = o;
		},
		delete: (/** @type {string} */ n) => {
			delete werte[n];
		}
	};
}

describe('Meldungen nach Weiterleitungen (Befund S5)', () => {
	it('gibt eine Meldung genau einmal zurück', () => {
		const dose = keksdose();
		setzeMeldung(/** @type {any} */ (dose), {
			art: 'verkauft',
			titel: 'Stille Stunde',
			id: '0123456789abcdef01234567',
			vorher: 'verfuegbar'
		});
		expect(dose.optionen.meldung).toMatchObject({ httpOnly: true, sameSite: 'lax', maxAge: 60 });
		expect(holeMeldung(/** @type {any} */ (dose))).toEqual({
			art: 'verkauft',
			titel: 'Stille Stunde',
			id: '0123456789abcdef01234567',
			vorher: 'verfuegbar'
		});
		expect(holeMeldung(/** @type {any} */ (dose))).toBeNull();
	});

	it.each([
		['kaputtes JSON', '{art:'],
		['unbekannte Art', JSON.stringify({ art: 'phishing', titel: 'Konto gesperrt' })],
		['kein Objekt', '42']
	])('ignoriert %s', (_name, wert) => {
		expect(holeMeldung(/** @type {any} */ (keksdose({ meldung: wert })))).toBeNull();
	});

	it('kürzt lange Titel und verwirft ungültige IDs und Status', () => {
		const m = holeMeldung(
			/** @type {any} */ (
				keksdose({
					meldung: JSON.stringify({
						art: 'geloescht',
						titel: 'x'.repeat(500),
						id: '../../admin',
						vorher: 'gestohlen'
					})
				})
			)
		);
		expect(m?.titel).toHaveLength(80);
		expect(m?.id).toBeUndefined();
		expect(m?.vorher).toBe('verfuegbar');
	});
});
