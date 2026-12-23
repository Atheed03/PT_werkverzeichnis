import { getDb } from './db.js';

/**
 * Brake for failed sign-ins (protection against guessing passwords).
 * Failed attempts are counted per e-mail and per IP address in a fixed time window.
 * MongoDB removes old entries automatically (TTL index on "ablauf", see db.js).
 */

export const FENSTER_MINUTEN = 15;
/** per account: enough for typos, too few for guessing */
export const MAX_PRO_KONTO = 5;
/** per IP: higher, because a whole class may share one IP (school Wi-Fi) */
export const MAX_PRO_IP = 100;

async function collection() {
	return (await getDb()).collection('fehlversuche');
}

/**
 * @param {string} email
 * @param {string} ip
 */
function schluessel(email, ip) {
	return [
		{ _id: `email:${email}`, max: MAX_PRO_KONTO },
		{ _id: `ip:${ip}`, max: MAX_PRO_IP }
	];
}

/**
 * Returns the minutes to wait (0 = sign-in allowed).
 * @param {string} email
 * @param {string} ip
 * @param {Date} [jetzt]
 */
export async function wartezeit(email, ip, jetzt = new Date()) {
	const col = await collection();
	let minuten = 0;
	for (const { _id, max } of schluessel(email, ip)) {
		const doc = await col.findOne({ _id: /** @type {any} */ (_id) });
		if (doc && new Date(doc.ablauf) > jetzt && doc.anzahl >= max) {
			const rest = Math.ceil((new Date(doc.ablauf).getTime() - jetzt.getTime()) / 60_000);
			minuten = Math.max(minuten, rest);
		}
	}
	return minuten;
}

/**
 * Counts a failed attempt. The window starts with the first failure.
 * @param {string} email
 * @param {string} ip
 * @param {Date} [jetzt]
 */
export async function merkeFehlversuch(email, ip, jetzt = new Date()) {
	const col = await collection();
	for (const { _id } of schluessel(email, ip)) {
		const doc = await col.findOne({ _id: /** @type {any} */ (_id) });
		const laeuft = doc && new Date(doc.ablauf) > jetzt;
		await col.updateOne(
			{ _id: /** @type {any} */ (_id) },
			{
				$set: laeuft
					? { anzahl: doc.anzahl + 1, ablauf: doc.ablauf }
					: { anzahl: 1, ablauf: new Date(jetzt.getTime() + FENSTER_MINUTEN * 60_000) }
			},
			{ upsert: true }
		);
	}
}

/**
 * After a successful sign-in the counter of the account starts again.
 * @param {string} email
 */
export async function loescheFehlversuche(email) {
	await (await collection()).deleteOne({ _id: /** @type {any} */ (`email:${email}`) });
}
