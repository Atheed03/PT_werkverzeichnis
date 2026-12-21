import de from './de.js';
import en from './en.js';
import { FAKTOR_MIN, FAKTOR_MAX } from '../preis.js';
import { BESCHREIBUNG_MAX } from '../validierung.js';

export const SPRACHEN = /** @type {const} */ (['de', 'en']);
export const SPRACH_COOKIE = 'sprache';

/** @typedef {(typeof SPRACHEN)[number]} Sprache */

/** @type {Record<Sprache, Record<string, string>>} */
export const WOERTERBUECHER = { de, en };

/** Values that many texts need, available as {platzhalter} in every text. */
const STANDARD = {
	faktorMin: FAKTOR_MIN,
	faktorMax: FAKTOR_MAX,
	passwortMin: 8,
	beschreibungMax: BESCHREIBUNG_MAX,
	jahr: new Date().getFullYear()
};

/**
 * Translates a key. Unknown keys are returned unchanged, so plain text still works.
 * Placeholders like {name} are replaced with values from params.
 * @param {string} sprache
 * @param {string} schluessel
 * @param {Record<string, string | number>} [params]
 */
export function uebersetze(sprache, schluessel, params = {}) {
	const woerter = WOERTERBUECHER[gueltigeSprache(sprache)];
	const text =
		woerter[schluessel] ?? /** @type {Record<string, string>} */ (de)[schluessel] ?? schluessel;
	/** @type {Record<string, string | number>} */
	const werte = { ...STANDARD, ...params };
	return text.replace(/\{(\w+)\}/g, (ganz, name) => (name in werte ? String(werte[name]) : ganz));
}

/**
 * Returns a supported language. Without a cookie, the browser language decides
 * (English only if the browser prefers English, otherwise German).
 * @param {string | null | undefined} wert
 * @param {string | null} [acceptLanguage]
 * @returns {Sprache}
 */
export function gueltigeSprache(wert, acceptLanguage = null) {
	const gefunden = SPRACHEN.find((s) => s === wert);
	if (gefunden) return gefunden;
	return acceptLanguage?.trim().toLowerCase().startsWith('en') ? 'en' : 'de';
}

/** @param {Sprache} sprache value for <html lang> */
export function htmlLang(sprache) {
	return sprache === 'en' ? 'en' : 'de-CH';
}
