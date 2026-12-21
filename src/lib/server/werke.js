import { ObjectId } from 'mongodb';
import { getDb } from './db.js';
import { loescheBild, speichereBildDaten } from './bilder.js';
// example pictures, painted for this app (inlined into the server bundle)
import morgenlicht from './beispielbilder/morgenlicht.jpg?inline';
import rheinufer from './beispielbilder/rheinufer.jpg?inline';
import stilleStunde from './beispielbilder/stille-stunde.jpg?inline';
import fragment from './beispielbilder/fragment-iii.jpg?inline';
import seeblick from './beispielbilder/seeblick.jpg?inline';
import { berechnePreis, FAKTOR_STANDARD } from '#lib/preis.js';
import { STATUS } from '#lib/validierung.js';

/**
 * @typedef {import('#lib/validierung.js').STATUS[number]} Status
 *   geplant (planned, e.g. a commission) → verfuegbar → reserviert → verkauft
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
 * @property {number} versand
 * @property {string} beschreibung
 * @property {number} preis
 * @property {Status} status
 * @property {string | null} verkauftAm
 * @property {string} erstelltAm
 * @property {string | null} bildId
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
		versand: doc.versand ?? 0,
		beschreibung: doc.beschreibung ?? '',
		preis: doc.preis,
		status: doc.status,
		verkauftAm: doc.verkauftAm ?? null,
		erstelltAm: new Date(doc.erstelltAm).toISOString(),
		bildId: doc.bildId ?? null
	};
}

/** @param {string} id */
function objectId(id) {
	return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

/**
 * @param {import('#lib/validierung.js').WerkDaten} daten
 * @param {number} rundung
 */
function mitPreis(daten, rundung) {
	return { ...daten, preis: berechnePreis({ ...daten, rundung }).total };
}

// All functions take the userId of the signed-in user as first argument.
// Every query filters by userId, so a user can never read or change works of someone else.

/**
 * Lists the works of a user, newest first. Optional status filter.
 * @param {string} userId
 * @param {Status | null} [status]
 * @returns {Promise<Werk[]>}
 */
export async function listeWerke(userId, status = null) {
	const docs = await (
		await werkeCollection()
	)
		.find(status ? { userId, status } : { userId })
		.sort({ erstelltAm: -1 })
		.toArray();
	return docs.map(toWerk);
}

/**
 * Number of works in total and per status.
 * @param {string} userId
 * @returns {Promise<Record<Status | 'alle', number>>}
 */
export async function zaehleWerke(userId) {
	const col = await werkeCollection();
	const [alle, ...proStatus] = await Promise.all([
		col.countDocuments({ userId }),
		...STATUS.map((status) => col.countDocuments({ userId, status }))
	]);
	return /** @type {Record<Status | 'alle', number>} */ ({
		alle,
		...Object.fromEntries(STATUS.map((s, i) => [s, proStatus[i]]))
	});
}

/**
 * Loads a work. Returns null if it does not exist or belongs to someone else.
 * @param {string} userId
 * @param {string} id
 * @returns {Promise<Werk | null>}
 */
export async function ladeWerk(userId, id) {
	const _id = objectId(id);
	if (!_id) return null;
	const doc = await (await werkeCollection()).findOne({ _id, userId });
	return doc ? toWerk(doc) : null;
}

/**
 * @param {string} userId
 * @param {import('#lib/validierung.js').WerkDaten} daten
 * @param {string | null} [bildId]
 * @param {'verfuegbar' | 'geplant'} [status]
 * @returns {Promise<string>} id of the new work
 */
export async function erstelleWerk(userId, daten, bildId = null, status = 'verfuegbar') {
	const { rundung } = await ladeEinstellungen(userId);
	const res = await (
		await werkeCollection()
	).insertOne({
		...mitPreis(daten, rundung),
		userId,
		bildId,
		status,
		verkauftAm: null,
		erstelltAm: new Date()
	});
	return String(res.insertedId);
}

/**
 * @param {string} userId
 * @param {string} id
 * @param {import('#lib/validierung.js').WerkDaten} daten
 * @param {{ bildId?: string | null }} [bild] new photo id, null to remove, omitted to keep
 * @returns {Promise<boolean>} false if the work does not exist
 */
export async function aktualisiereWerk(userId, id, daten, bild = {}) {
	const _id = objectId(id);
	if (!_id) return false;
	const col = await werkeCollection();
	const alt = await col.findOne({ _id, userId });
	if (!alt) return false;
	const { rundung } = await ladeEinstellungen(userId);
	/** @type {Record<string, any>} */
	const aenderung = { ...mitPreis(daten, rundung), geaendertAm: new Date() };
	if ('bildId' in bild) aenderung.bildId = bild.bildId;
	await col.updateOne({ _id, userId }, { $set: aenderung });
	// remove the old photo when it was replaced or removed
	if ('bildId' in bild && alt.bildId && alt.bildId !== bild.bildId) {
		await loescheBild(userId, alt.bildId);
	}
	return true;
}

/**
 * @param {string} userId
 * @param {string} id
 * @param {Status} status
 * @param {string | null} [verkauftAm]
 */
export async function setzeStatus(userId, id, status, verkauftAm = null) {
	const _id = objectId(id);
	if (!_id) return false;
	const res = await (
		await werkeCollection()
	).updateOne(
		{ _id, userId },
		{ $set: { status, verkauftAm: status === 'verkauft' ? verkauftAm : null } }
	);
	return res.matchedCount === 1;
}

/**
 * Deletes a work and its photo.
 * @param {string} userId
 * @param {string} id
 */
export async function loescheWerk(userId, id) {
	const _id = objectId(id);
	if (!_id) return false;
	const col = await werkeCollection();
	const alt = await col.findOne({ _id, userId });
	if (!alt) return false;
	await col.deleteOne({ _id, userId });
	await loescheBild(userId, alt.bildId);
	return true;
}

/**
 * @param {string} userId
 * @returns {Promise<Einstellungen>}
 */
export async function ladeEinstellungen(userId) {
	const doc = await (
		await getDb()
	)
		.collection('einstellungen')
		.findOne({ _id: /** @type {any} */ (userId) });
	return {
		standardfaktor: doc?.standardfaktor ?? STANDARD_EINSTELLUNGEN.standardfaktor,
		waehrung: doc?.waehrung ?? STANDARD_EINSTELLUNGEN.waehrung,
		rundung: doc?.rundung ?? STANDARD_EINSTELLUNGEN.rundung
	};
}

/**
 * @param {string} userId
 * @param {Einstellungen} werte
 */
export async function speichereEinstellungen(userId, werte) {
	await (
		await getDb()
	)
		.collection('einstellungen')
		.updateOne({ _id: /** @type {any} */ (userId) }, { $set: werte }, { upsert: true });
}

/**
 * Example works for a quick start and for usability tests.
 * @type {Array<import('#lib/validierung.js').WerkDaten & { status: Status, verkauftAm: string | null, bild: string }>}
 */
const BEISPIELE = [
	{
		titel: 'Morgenlicht',
		technik: 'Acryl',
		breite: 60,
		hoehe: 80,
		jahr: 2026,
		faktor: 7.5,
		material: 100,
		versand: 0,
		beschreibung: 'Sonnenaufgang über den Hügeln, in warmen Acryl-Lasuren gemalt.',
		status: 'verfuegbar',
		verkauftAm: null,
		bild: morgenlicht
	},
	{
		titel: 'Rheinufer',
		technik: 'Öl',
		breite: 50,
		hoehe: 70,
		jahr: 2025,
		faktor: 6,
		material: 80,
		versand: 35,
		beschreibung: 'Abendstimmung am Rhein. An der Herbstausstellung verkauft und verschickt.',
		status: 'verkauft',
		verkauftAm: '2026-10-12',
		bild: rheinufer
	},
	{
		titel: 'Stille Stunde',
		technik: 'Acryl',
		breite: 80,
		hoehe: 100,
		jahr: 2025,
		faktor: 7,
		material: 150,
		versand: 0,
		beschreibung: 'Farbfelder in Blau, entstanden in ruhigen Morgenstunden im Atelier.',
		status: 'verfuegbar',
		verkauftAm: null,
		bild: stilleStunde
	},
	{
		titel: 'Fragment III',
		technik: 'Mischtechnik',
		breite: 30,
		hoehe: 40,
		jahr: 2026,
		faktor: 8,
		material: 40,
		versand: 0,
		beschreibung: 'Dritte Arbeit der Serie «Fragmente»: Papier, Acryl und Tusche.',
		status: 'verfuegbar',
		verkauftAm: null,
		bild: fragment
	},
	{
		titel: 'Seeblick (Auftrag)',
		technik: 'Aquarell',
		breite: 40,
		hoehe: 30,
		jahr: 2026,
		faktor: 7,
		material: 60,
		versand: 25,
		beschreibung:
			'Auftragsarbeit: Blick vom Balkon auf den See. Skizze ist abgesegnet, Abgabe im März.',
		status: 'geplant',
		verkauftAm: null,
		bild: seeblick
	}
];

/**
 * Inserts example works for a user, only if the user has no works yet.
 * @param {string} userId
 * @returns {Promise<number>} number of inserted works
 */
export async function ladeBeispieldaten(userId) {
	const col = await werkeCollection();
	if ((await col.countDocuments({ userId })) > 0) return 0;
	const { rundung } = await ladeEinstellungen(userId);
	const jetzt = Date.now();
	for (const [i, { bild, ...beispiel }] of BEISPIELE.entries()) {
		const daten = Buffer.from(bild.slice(bild.indexOf(',') + 1), 'base64');
		const bildId = await speichereBildDaten(userId, 'image/jpeg', daten);
		await col.insertOne({
			...mitPreis(beispiel, rundung),
			userId,
			bildId,
			erstelltAm: new Date(jetzt - i * 60_000)
		});
	}
	return BEISPIELE.length;
}
