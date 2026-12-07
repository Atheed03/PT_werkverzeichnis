import { ObjectId } from 'mongodb';
import { getDb } from './db.js';
import { hashPasswort, pruefePasswort, neuesToken, tokenHash } from './passwort.js';

export const SESSION_COOKIE = 'session';
export const SESSION_TAGE = 30;

const DUMMY_HASH = `scrypt$${Buffer.alloc(16).toString('base64')}$${Buffer.alloc(64).toString('base64')}`;

/**
 * @typedef {Object} Benutzer
 * @property {string} id
 * @property {string} name
 * @property {string} email
 */

async function benutzerCollection() {
	return (await getDb()).collection('benutzer');
}

async function sessionCollection() {
	return (await getDb()).collection('sessions');
}

/**
 * Registers a new user. Returns null if the e-mail is already taken.
 * @param {{ name: string, email: string, passwort: string }} daten
 * @returns {Promise<string | null>} user id
 */
export async function registriere({ name, email, passwort }) {
	const col = await benutzerCollection();
	if (await col.findOne({ email })) return null;
	try {
		const res = await col.insertOne({
			name,
			email,
			passwortHash: await hashPasswort(passwort),
			erstelltAm: new Date()
		});
		return String(res.insertedId);
	} catch (e) {
		// unique index on email (race condition)
		if (/** @type {any} */ (e)?.code === 11000) return null;
		throw e;
	}
}

/**
 * Checks e-mail and password. Returns the user id or null.
 * @param {string} email
 * @param {string} passwort
 */
export async function anmelden(email, passwort) {
	const user = await (await benutzerCollection()).findOne({ email });
	// always run the hash check so the response time does not reveal whether the e-mail exists
	const ok = await pruefePasswort(passwort, user?.passwortHash ?? DUMMY_HASH);
	return user && ok ? String(user._id) : null;
}

/**
 * Creates a session and returns the token for the cookie.
 * @param {string} userId
 */
export async function erstelleSession(userId) {
	const token = neuesToken();
	const ablauf = new Date(Date.now() + SESSION_TAGE * 24 * 60 * 60 * 1000);
	await (
		await sessionCollection()
	).insertOne({
		_id: /** @type {any} */ (tokenHash(token)),
		userId,
		ablauf
	});
	return { token, ablauf };
}

/**
 * Loads the user for a session token. Expired sessions are removed.
 * @param {string | undefined} token
 * @returns {Promise<Benutzer | null>}
 */
export async function ladeSession(token) {
	if (!token) return null;
	const sessions = await sessionCollection();
	const _id = /** @type {any} */ (tokenHash(token));
	const session = await sessions.findOne({ _id });
	if (!session) return null;
	if (new Date(session.ablauf) < new Date()) {
		await sessions.deleteOne({ _id });
		return null;
	}
	const user = await (await benutzerCollection()).findOne({ _id: new ObjectId(session.userId) });
	return user ? { id: String(user._id), name: user.name, email: user.email } : null;
}

/** @param {string | undefined} token */
export async function abmelden(token) {
	if (!token) return;
	await (await sessionCollection()).deleteOne({ _id: /** @type {any} */ (tokenHash(token)) });
}
