/**
 * Price calculation for artworks.
 * Formula: (width + height) × factor + material, rounded to the configured step.
 */

export const FAKTOR_MIN = 3;
export const FAKTOR_MAX = 15;
export const FAKTOR_STANDARD = 7.5;

/**
 * @typedef {Object} PreisEingabe
 * @property {number} breite width in cm
 * @property {number} hoehe height in cm
 * @property {number} faktor artist factor
 * @property {number} [material] material and frame costs
 * @property {number} [rundung] rounding step (e.g. 1, 5, 10, 50)
 * @property {number} [versand] shipping costs (not rounded, not part of the artwork price)
 */

/**
 * @typedef {Object} PreisErgebnis
 * @property {number} groesse size component: (width + height) × factor
 * @property {number} material material component
 * @property {number} total total price, rounded
 * @property {number} versand shipping costs
 * @property {number} mitVersand price for the buyer including shipping
 */

/**
 * Rounds a value to the nearest multiple of step.
 * @param {number} wert
 * @param {number} [schritt]
 */
export function runden(wert, schritt = 1) {
	if (!Number.isFinite(wert)) return 0;
	const s = Number.isFinite(schritt) && schritt > 0 ? schritt : 1;
	return Math.round(wert / s) * s;
}

/**
 * Calculates the recommended price. Invalid or negative inputs count as 0.
 * @param {PreisEingabe} eingabe
 * @returns {PreisErgebnis}
 */
export function berechnePreis({ breite, hoehe, faktor, material = 0, rundung = 1, versand = 0 }) {
	const b = positiv(breite);
	const h = positiv(hoehe);
	const f = positiv(faktor);
	const m = positiv(material);
	const v = positiv(versand);
	const groesse = Math.round((b + h) * f * 100) / 100;
	const total = runden(groesse + m, rundung);
	return { groesse, material: m, total, versand: v, mitVersand: total + v };
}

/**
 * Formats an amount, e.g. "CHF 1'150" (German, Swiss style) or "CHF 1,150" (English).
 * @param {number} betrag
 * @param {string} [waehrung]
 * @param {string} [sprache] 'de' or 'en'
 */
export function formatBetrag(betrag, waehrung = 'CHF', sprache = 'de') {
	const n = Number.isFinite(betrag) ? betrag : 0;
	const ganz = Number.isInteger(n);
	const [vor, nach] = Math.abs(n)
		.toFixed(ganz ? 0 : 2)
		.split('.');
	const mitTrenner = vor.replace(/\B(?=(\d{3})+(?!\d))/g, sprache === 'en' ? ',' : "'");
	return `${waehrung} ${n < 0 ? '-' : ''}${mitTrenner}${nach ? '.' + nach : ''}`;
}

/**
 * Returns the i18n key for the level of a factor (beginner … established).
 * @param {number} faktor
 */
export function faktorStufe(faktor) {
	if (faktor < 6) return 'stufe.einstieg';
	if (faktor < 10) return 'stufe.fortgeschritten';
	return 'stufe.etabliert';
}

/**
 * Finds the own works most similar in size (by width + height).
 * @template {{ breite: number, hoehe: number }} T
 * @param {T[]} werke
 * @param {number} breite
 * @param {number} hoehe
 * @param {number} [anzahl]
 * @returns {T[]}
 */
export function aehnlicheWerke(werke, breite, hoehe, anzahl = 2) {
	const ziel = positiv(breite) + positiv(hoehe);
	if (ziel === 0) return [];
	return [...werke]
		.sort((a, b) => Math.abs(a.breite + a.hoehe - ziel) - Math.abs(b.breite + b.hoehe - ziel))
		.slice(0, anzahl);
}

/** @param {unknown} wert */
function positiv(wert) {
	const n = Number(wert);
	return Number.isFinite(n) && n > 0 ? n : 0;
}
