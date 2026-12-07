import { describe, it, expect } from 'vitest';
import de from './de.js';
import en from './en.js';
import { uebersetze, gueltigeSprache, htmlLang } from './uebersetze.js';
import { TECHNIKEN } from '../validierung.js';

describe('Wörterbücher', () => {
	it('haben in beiden Sprachen dieselben Schlüssel', () => {
		expect(Object.keys(en).sort()).toEqual(Object.keys(de).sort());
	});

	it('enthalten keine leeren Texte', () => {
		for (const text of [...Object.values(de), ...Object.values(en)])
			expect(text.trim()).not.toBe('');
	});

	it('haben pro Text dieselben Platzhalter', () => {
		const platzhalter = (/** @type {string} */ t) =>
			[...t.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
		for (const [k, text] of Object.entries(de)) {
			expect(platzhalter(/** @type {Record<string,string>} */ (en)[k]), k).toEqual(
				platzhalter(text)
			);
		}
	});

	it('übersetzen alle Techniken', () => {
		for (const technik of TECHNIKEN) expect(de).toHaveProperty(`technik.${technik}`);
	});
});

describe('uebersetze', () => {
	it('übersetzt in die gewählte Sprache', () => {
		expect(uebersetze('de', 'nav.werke')).toBe('Werke');
		expect(uebersetze('en', 'nav.werke')).toBe('Works');
	});

	it('ersetzt Platzhalter', () => {
		expect(uebersetze('en', 'meldung.verkauft', { titel: 'Rheinufer' })).toBe(
			'“Rheinufer” is marked as sold.'
		);
	});

	it('setzt Standardwerte wie den Faktorbereich ein', () => {
		expect(uebersetze('de', 'f.faktor_bereich')).toBe('Der Faktor muss zwischen 3 und 15 liegen.');
	});

	it('gibt unbekannte Schlüssel unverändert zurück', () => {
		expect(uebersetze('en', 'kein.schluessel')).toBe('kein.schluessel');
	});
});

describe('gueltigeSprache', () => {
	it('verwendet das Cookie, wenn gültig', () => {
		expect(gueltigeSprache('en', 'de-CH')).toBe('en');
	});

	it('richtet sich ohne Cookie nach dem Browser', () => {
		expect(gueltigeSprache(undefined, 'en-GB,en;q=0.9')).toBe('en');
		expect(gueltigeSprache(undefined, 'fr-CH,fr;q=0.9')).toBe('de');
		expect(gueltigeSprache('xx', null)).toBe('de');
	});

	it('liefert das passende lang-Attribut', () => {
		expect(htmlLang('de')).toBe('de-CH');
		expect(htmlLang('en')).toBe('en');
	});
});
