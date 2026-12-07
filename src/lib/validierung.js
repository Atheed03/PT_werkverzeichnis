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
export const WAEHRUNGEN = ['CHF', 'EUR'];

/**
 * @typedef {Object} WerkDaten
 * @property {string} titel
 * @property {string} technik
 * @property {number} breite
 * @property {number} hoehe
 * @property {number | null} jahr
 * @property {number} faktor
 * @property {number} material
 */

/**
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

	if (!titel) fehler.titel = 'Bitte gib einen Titel ein.';
	else if (titel.length > 80) fehler.titel = 'Der Titel darf höchstens 80 Zeichen lang sein.';

	masse('breite', 'Breite', breite, fehler);
	masse('hoehe', 'Höhe', hoehe, fehler);

	if (jahr !== null && (!Number.isInteger(jahr) || jahr < 1900 || jahr > aktuellesJahr)) {
		fehler.jahr = `Das Jahr muss zwischen 1900 und ${aktuellesJahr} liegen.`;
	}

	if (faktor === null || Number.isNaN(faktor) || faktor < FAKTOR_MIN || faktor > FAKTOR_MAX) {
		fehler.faktor = `Der Faktor muss zwischen ${FAKTOR_MIN} und ${FAKTOR_MAX} liegen.`;
	}

	if (material !== null && (Number.isNaN(material) || material < 0 || material > 100000)) {
		fehler.material = "Bitte gib einen Betrag zwischen 0 und 100'000 ein.";
	}

	return {
		werte: {
			titel,
			technik,
			breite: breite ?? 0,
			hoehe: hoehe ?? 0,
			jahr: jahr ?? null,
			faktor: faktor ?? 0,
			material: material ?? 0
		},
		fehler,
		ok: Object.keys(fehler).length === 0
	};
}

/**
 * Validates only the fields of step 1 (used before switching to step 2).
 * @param {Record<string, any>} eingabe
 */
export function validiereSchritt1(eingabe) {
	const { fehler } = validiereWerk({ ...eingabe, faktor: 7.5, material: 0 });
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
		fehler.standardfaktor = `Der Faktor muss zwischen ${FAKTOR_MIN} und ${FAKTOR_MAX} liegen.`;
	}
	if (!WAEHRUNGEN.includes(waehrung)) fehler.waehrung = 'Bitte wähle eine Währung.';
	if (rundung === null || !RUNDUNGEN.includes(rundung))
		fehler.rundung = 'Bitte wähle eine Rundung.';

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
	if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return { fehler: 'Bitte gib ein gültiges Datum ein.' };
	const datum = new Date(text + 'T00:00:00');
	if (Number.isNaN(datum.getTime())) return { fehler: 'Bitte gib ein gültiges Datum ein.' };
	const ende = new Date(heute);
	ende.setHours(23, 59, 59, 999);
	if (datum > ende) return { fehler: 'Das Verkaufsdatum darf nicht in der Zukunft liegen.' };
	return { datum: text };
}

/**
 * @param {string} feld
 * @param {string} name
 * @param {number | null} wert
 * @param {Fehler} fehler
 */
function masse(feld, name, wert, fehler) {
	if (wert === null) fehler[feld] = `Bitte gib die ${name} ein.`;
	else if (Number.isNaN(wert)) fehler[feld] = `Die ${name} muss eine Zahl sein.`;
	else if (wert <= 0 || wert > 1000)
		fehler[feld] = `Die ${name} muss zwischen 1 und 1000 cm liegen.`;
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

	if (!name) fehler.name = 'Bitte gib deinen Namen ein.';
	else if (name.length > 60) fehler.name = 'Der Name darf höchstens 60 Zeichen lang sein.';
	if (!EMAIL.test(email)) fehler.email = 'Bitte gib eine gültige E-Mail-Adresse ein.';
	if (passwort.length < PASSWORT_MIN)
		fehler.passwort = `Das Passwort muss mindestens ${PASSWORT_MIN} Zeichen lang sein.`;
	else if (passwort.length > 200) fehler.passwort = 'Das Passwort ist zu lang.';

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
	if (!email) fehler.email = 'Bitte gib deine E-Mail-Adresse ein.';
	if (!passwort) fehler.passwort = 'Bitte gib dein Passwort ein.';
	return { werte: { email, passwort }, fehler, ok: Object.keys(fehler).length === 0 };
}
