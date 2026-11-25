import { ObjectId } from 'mongodb';
import { getDb } from './db.js';
import { berechnePreis, FAKTOR_STANDARD } from '#lib/preis.js';

/**
 * @typedef {'verfuegbar' | 'verkauft'} Status
 *
 * @typedef {Object} Werk
 * @property {string} id
 * @property {string} titel
 * @property {string} technik
 * @property {number} breite
 * @property {number} hoehe
 * @property {number | null} jahr
 * @property {number} faktor
 * @property {number} material
 * @property {number} preis
 * @property {Status} status
 * @property {string | null} verkauftAm
 * @property {string} erstelltAm
 *
 * @typedef {Object} Einstellungen
 * @property {number} standardfaktor
 * @property {string} waehrung
 * @property {number} rundung
 */

/** @type {Einstellungen} */
export const STANDARD_EINSTELLUNGEN = {
	standardfaktor: FAKTOR_STANDARD,
	waehrung: 'CHF',
	rundung: 5
};

async function werkeCollection() {
	return (await getDb()).collection('werke');
}

/**
 * @param {any} doc
 * @returns {Werk}
 */
function toWerk(doc) {
	return {
		id: String(doc._id),
		titel: doc.titel,
		technik: doc.technik ?? '',
		breite: doc.breite,
		hoehe: doc.hoehe,
		jahr: doc.jahr ?? null,
		faktor: doc.faktor,
		material: doc.material ?? 0,
		preis: doc.preis,
		status: doc.status,
		verkauftAm: doc.verkauftAm ?? null,
		erstelltAm: new Date(doc.erstelltAm).toISOString()
	};
}

/** @param {string} id */
function objectId(id) {
	return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

/**
 * Lists works, newest first. Optional status filter.
 * @param {Status | null} [status]
 * @returns {Promise<Werk[]>}
 */
export async function listeWerke(status = null) {
	const col = await werkeCollection();
	const docs = await col
		.find(status ? { status } : {})
		.sort({ erstelltAm: -1 })
		.toArray();
	return docs.map(toWerk);
}

/** @returns {Promise<{ alle: number, verfuegbar: number, verkauft: number }>} */
export async function zaehleWerke() {
	const col = await werkeCollection();
	const [alle, verfuegbar] = await Promise.all([
		col.countDocuments({}),
		col.countDocuments({ status: 'verfuegbar' })
	]);
	return { alle, verfuegbar, verkauft: alle - verfuegbar };
}

/**
 * @param {string} id
 * @returns {Promise<Werk | null>}
 */
export async function ladeWerk(id) {
	const _id = objectId(id);
	if (!_id) return null;
	const doc = await (await werkeCollection()).findOne({ _id });
	return doc ? toWerk(doc) : null;
}

/**
 * @param {import('#lib/validierung.js').WerkDaten} daten
 * @param {number} rundung
 */
function mitPreis(daten, rundung) {
	return { ...daten, preis: berechnePreis({ ...daten, rundung }).total };
}

/**
 * @param {import('#lib/validierung.js').WerkDaten} daten
 * @returns {Promise<string>} id of the new work
 */
export async function erstelleWerk(daten) {
	const { rundung } = await ladeEinstellungen();
	const res = await (
		await werkeCollection()
	).insertOne({
		...mitPreis(daten, rundung),
		status: 'verfuegbar',
		verkauftAm: null,
		erstelltAm: new Date()
	});
	return String(res.insertedId);
}

/**
 * @param {string} id
 * @param {import('#lib/validierung.js').WerkDaten} daten
 * @returns {Promise<boolean>} false if the work does not exist
 */
export async function aktualisiereWerk(id, daten) {
	const _id = objectId(id);
	if (!_id) return false;
	const { rundung } = await ladeEinstellungen();
	const res = await (
		await werkeCollection()
	).updateOne({ _id }, { $set: { ...mitPreis(daten, rundung), geaendertAm: new Date() } });
	return res.matchedCount === 1;
}

/**
 * @param {string} id
 * @param {Status} status
 * @param {string | null} [verkauftAm]
 */
export async function setzeStatus(id, status, verkauftAm = null) {
	const _id = objectId(id);
	if (!_id) return false;
	const res = await (
		await werkeCollection()
	).updateOne({ _id }, { $set: { status, verkauftAm: status === 'verkauft' ? verkauftAm : null } });
	return res.matchedCount === 1;
}

/** @param {string} id */
export async function loescheWerk(id) {
	const _id = objectId(id);
	if (!_id) return false;
	const res = await (await werkeCollection()).deleteOne({ _id });
	return res.deletedCount === 1;
}

/** @returns {Promise<Einstellungen>} */
export async function ladeEinstellungen() {
	const doc = await (
		await getDb()
	)
		.collection('einstellungen')
		.findOne({ _id: /** @type {any} */ ('app') });
	return {
		standardfaktor: doc?.standardfaktor ?? STANDARD_EINSTELLUNGEN.standardfaktor,
		waehrung: doc?.waehrung ?? STANDARD_EINSTELLUNGEN.waehrung,
		rundung: doc?.rundung ?? STANDARD_EINSTELLUNGEN.rundung
	};
}

/** @param {Einstellungen} werte */
export async function speichereEinstellungen(werte) {
	await (
		await getDb()
	)
		.collection('einstellungen')
		.updateOne({ _id: /** @type {any} */ ('app') }, { $set: werte }, { upsert: true });
}
