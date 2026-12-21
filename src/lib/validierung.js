import { FAKTOR_MIN, FAKTOR_MAX } from './preis.js';

export const TECHNIKEN = [
	'Acryl',
	'Öl',
	'Aquarell',
	'Mischtechnik',
	'Keramik',
	'Illustration',
	'Andere'
];
export const RUNDUNGEN = [1, 5, 10, 50];
export const WAEHRUNGEN = ['CHF', 'EUR', 'USD'];
/** Status of a work, in the order of its life cycle. */
export const STATUS = /** @type {const} */ (['geplant', 'verfuegbar', 'reserviert', 'verkauft']);
export const BESCHREIBUNG_MAX = 1000;
export const VERSAND_MAX = 10000;

/**
 * @typedef {Object} WerkDaten
 * @property {string} titel
 * @property {string} technik
 * @property {number} breite
 * @property {number} hoehe
 * @property {number | null} jahr
 * @property {number} faktor
 * @property {number} material
 * @property {number} versand shipping costs, added to the price for the buyer (not rounded)
 * @property {string} beschreibung story, idea or notes
 */

/**
 * Error map: field name → i18n key (see src/lib/i18n).
 * @typedef {Record<string, string>} Fehler
 */

/**
 * Parses a number from form input; accepts a comma as decimal separator.
 * Returns null for empty input and NaN for invalid input.
 * @param {FormDataEntryValue | null | undefined} wert
 */
export function zahl(wert) {
	if (wert === null || wert === undefined) return null;
	const text = String(wert).trim().replace(',', '.');
	if (text === '') return null;
	return /^-?\d+(\.\d+)?$/.test(text) ? Number(text) : NaN;
}

/**
 * Validates the artwork form (step 1 and 2).
 * @param {FormData | Record<string, any>} eingabe
 * @param {{ aktuellesJahr?: number }} [optionen]
 * @returns {{ werte: WerkDaten, fehler: Fehler, ok: boolean }}
 */
export function validiereWerk(eingabe, { aktuellesJahr = new Date().getFullYear() } = {}) {
	const lies = (/** @type {string} */ k) =>
		eingabe instanceof FormData ? eingabe.get(k) : eingabe[k];

	/** @type {Fehler} */
	const fehler = {};
	const titel = String(lies('titel') ?? '').trim();
	const technik = String(lies('technik') ?? '').trim();
	const breite = zahl(lies('breite'));
	const hoehe = zahl(lies('hoehe'));
	const jahr = zahl(lies('jahr'));
	const faktor = zahl(lies('faktor'));
	const material = zahl(lies('material'));
	const versand = zahl(lies('versand'));
	const beschreibung = String(lies('beschreibung') ?? '')
		.replace(/\r\n/g, '\n')
		.trim();

	if (!titel) fehler.titel = 'f.titel_leer';
	else if (titel.length > 80) fehler.titel = 'f.titel_lang';

	if (!TECHNIKEN.includes(technik)) fehler.technik = 'f.technik';

	masse('breite', breite, fehler);
	masse('hoehe', hoehe, fehler);

	if (jahr !== null && (!Number.isInteger(jahr) || jahr < 1900 || jahr > aktuellesJahr)) {
		fehler.jahr = 'f.jahr_bereich';
	}

	if (faktor === null || Number.isNaN(faktor) || faktor < FAKTOR_MIN || faktor > FAKTOR_MAX) {
		fehler.faktor = 'f.faktor_bereich';
	}

	if (material !== null && (Number.isNaN(material) || material < 0 || material > 100000)) {
		fehler.material = 'f.material_bereich';
	}

	if (versand !== null && (Number.isNaN(versand) || versand < 0 || versand > VERSAND_MAX)) {
		fehler.versand = 'f.versand_bereich';
	}

	if (beschreibung.length > BESCHREIBUNG_MAX) fehler.beschreibung = 'f.beschreibung_lang';

	return {
		werte: {
			titel,
			technik,
			breite: breite ?? 0,
			hoehe: hoehe ?? 0,
			jahr: jahr ?? null,
			faktor: faktor ?? 0,
			material: material ?? 0,
			versand: versand ?? 0,
			beschreibung
		},
		fehler,
		ok: Object.keys(fehler).length === 0
	};
}

/**
 * Status of a new work: "planned" (e.g. a commission) or finished and available.
 * @param {FormDataEntryValue | null} wert
 * @returns {'geplant' | 'verfuegbar'}
 */
export function startStatus(wert) {
	return wert === 'geplant' ? 'geplant' : 'verfuegbar';
}

/**
 * Validates only the fields of step 1 (used before switching to step 2).
 * @param {Record<string, any>} eingabe
 */
export function validiereSchritt1(eingabe) {
	const { fehler } = validiereWerk({ ...eingabe, faktor: 7.5, material: 0, versand: 0 });
	return fehler;
}

/**
 * Validates the settings form.
 * @param {FormData} eingabe
 */
export function validiereEinstellungen(eingabe) {
	/** @type {Fehler} */
	const fehler = {};
	const standardfaktor = zahl(eingabe.get('standardfaktor'));
	const waehrung = String(eingabe.get('waehrung') ?? '');
	const rundung = zahl(eingabe.get('rundung'));

	if (
		standardfaktor === null ||
		Number.isNaN(standardfaktor) ||
		standardfaktor < FAKTOR_MIN ||
		standardfaktor > FAKTOR_MAX
	) {
		fehler.standardfaktor = 'f.faktor_bereich';
	}
	if (!WAEHRUNGEN.includes(waehrung)) fehler.waehrung = 'f.waehrung';
	if (rundung === null || !RUNDUNGEN.includes(rundung)) fehler.rundung = 'f.rundung';

	return {
		werte: { standardfaktor: standardfaktor ?? 0, waehrung, rundung: rundung ?? 1 },
		fehler,
		ok: Object.keys(fehler).length === 0
	};
}

/**
 * Validates a sale date (format YYYY-MM-DD, not in the future).
 * @param {FormDataEntryValue | null} wert
 * @param {Date} [heute]
 */
export function validiereVerkaufsdatum(wert, heute = new Date()) {
	const text = String(wert ?? '');
	if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return { fehler: 'f.datum_ungueltig' };
	const datum = new Date(text + 'T00:00:00');
	// JavaScript turns 2026-02-30 into 2 March; compare back to catch impossible dates
	const [jahr, monat, tag] = text.split('-').map(Number);
	if (
		Number.isNaN(datum.getTime()) ||
		datum.getFullYear() !== jahr ||
		datum.getMonth() + 1 !== monat ||
		datum.getDate() !== tag
	) {
		return { fehler: 'f.datum_ungueltig' };
	}
	const ende = new Date(heute);
	ende.setHours(23, 59, 59, 999);
	if (datum > ende) return { fehler: 'f.datum_zukunft' };
	return { datum: text };
}

/**
 * @param {string} feld
 * @param {number | null} wert
 * @param {Fehler} fehler
 */
function masse(feld, wert, fehler) {
	if (wert === null) fehler[feld] = `f.${feld}_leer`;
	else if (Number.isNaN(wert)) fehler[feld] = `f.${feld}_zahl`;
	else if (wert <= 0 || wert > 1000) fehler[feld] = `f.${feld}_bereich`;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PASSWORT_MIN = 8;

/**
 * Validates the registration form. The e-mail is normalised to lower case.
 * @param {FormData} eingabe
 */
export function validiereRegistrierung(eingabe) {
	/** @type {Fehler} */
	const fehler = {};
	const name = String(eingabe.get('name') ?? '').trim();
	const email = String(eingabe.get('email') ?? '')
		.trim()
		.toLowerCase();
	const passwort = String(eingabe.get('passwort') ?? '');

	if (!name) fehler.name = 'f.name_leer';
	else if (name.length > 60) fehler.name = 'f.name_lang';
	if (!EMAIL.test(email)) fehler.email = 'f.email_ungueltig';
	if (passwort.length < PASSWORT_MIN) fehler.passwort = 'f.passwort_kurz';
	else if (passwort.length > 200) fehler.passwort = 'f.passwort_lang';

	return { werte: { name, email, passwort }, fehler, ok: Object.keys(fehler).length === 0 };
}

/**
 * Validates the login form.
 * @param {FormData} eingabe
 */
export function validiereAnmeldung(eingabe) {
	/** @type {Fehler} */
	const fehler = {};
	const email = String(eingabe.get('email') ?? '')
		.trim()
		.toLowerCase();
	const passwort = String(eingabe.get('passwort') ?? '');
	if (!email) fehler.email = 'f.email_leer';
	if (!passwort) fehler.passwort = 'f.passwort_leer';
	return { werte: { email, passwort }, fehler, ok: Object.keys(fehler).length === 0 };
}
