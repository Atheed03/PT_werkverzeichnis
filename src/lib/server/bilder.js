import { Binary, ObjectId } from 'mongodb';
import { getDb } from './db.js';
import { pruefeBild, passtZumTyp } from '#lib/bild.js';

async function bilderCollection() {
	return (await getDb()).collection('bilder');
}

/**
 * Stores a photo and returns its id.
 * @param {string} userId
 * @param {File} datei already validated with pruefeBild()
 */
export async function speichereBild(userId, datei) {
	return speichereBildDaten(userId, datei.type, Buffer.from(await datei.arrayBuffer()));
}

/**
 * Stores image bytes (e.g. the example pictures) and returns the id.
 * @param {string} userId
 * @param {string} typ
 * @param {Buffer} daten
 */
export async function speichereBildDaten(userId, typ, daten) {
	const res = await (
		await bilderCollection()
	).insertOne({
		userId,
		typ,
		groesse: daten.length,
		daten: new Binary(daten),
		erstelltAm: new Date()
	});
	return String(res.insertedId);
}

/**
 * Loads a photo of the given user. Returns null for photos of other users.
 * @param {string} userId
 * @param {string} id
 * @returns {Promise<{ typ: string, daten: Uint8Array } | null>}
 */
export async function ladeBild(userId, id) {
	if (!ObjectId.isValid(id)) return null;
	const doc = await (await bilderCollection()).findOne({ _id: new ObjectId(id), userId });
	if (!doc) return null;
	const binary = /** @type {Binary} */ (doc.daten);
	return { typ: doc.typ, daten: new Uint8Array(binary.buffer.subarray(0, binary.length())) };
}

/**
 * @param {string} userId
 * @param {string | null | undefined} id
 */
export async function loescheBild(userId, id) {
	if (!id || !ObjectId.isValid(id)) return;
	await (await bilderCollection()).deleteOne({ _id: new ObjectId(id), userId });
}

/**
 * Reads the photo fields of the artwork form.
 * - new file: validated and stored, returns its id
 * - "bildEntfernen" set: returns bildId null
 * - nothing: returns {} (keep the current photo)
 * @param {string} userId
 * @param {FormData} formData
 * @returns {Promise<{ fehler?: string, bildId?: string | null }>}
 */
export async function bildAusFormular(userId, formData) {
	const datei = formData.get('bild');
	if (datei instanceof File && datei.size > 0) {
		const fehler = pruefeBild(datei);
		if (fehler) return { fehler };
		const daten = Buffer.from(await datei.arrayBuffer());
		if (!passtZumTyp(daten, datei.type)) return { fehler: 'f.bild_format' };
		return { bildId: await speichereBildDaten(userId, datei.type, daten) };
	}
	if (formData.get('bildEntfernen') === '1') return { bildId: null };
	return {};
}
