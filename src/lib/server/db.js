import { MongoClient } from 'mongodb';
import { dev } from '$app/env';
import { MONGODB_URI, MONGODB_DB } from '$app/env/private';
import { createMemoryDb } from './memory-db.js';

/** @typedef {import('./memory-db.js').Db} Db */

/** @type {Promise<Db> | null} */
let db = null;

/**
 * Returns the database. Uses MongoDB when MONGODB_URI is set.
 * Without it, an in-memory store is used in dev; in production this is an error.
 * @returns {Promise<Db>}
 */
export function getDb() {
	if (!db) {
		db = connect().catch((fehler) => {
			// do not cache a failed connection: the next request tries again
			db = null;
			console.error('[db] Verbindung zu MongoDB fehlgeschlagen:', fehler?.message ?? fehler);
			throw fehler;
		});
	}
	return db;
}

async function connect() {
	if (!MONGODB_URI) {
		if (!dev) throw new Error('MONGODB_URI ist nicht gesetzt.');
		console.warn('[db] MONGODB_URI fehlt – verwende In-Memory-Speicher (nur Entwicklung).');
		return createMemoryDb();
	}
	// short timeout: Netlify functions stop after 10 seconds
	const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
	await client.connect();
	const database = client.db(MONGODB_DB);
	try {
		await ensureIndexes(database);
	} catch (fehler) {
		// indexes speed things up and keep e-mails unique, but the app still works without them
		console.warn(
			'[db] Indexe konnten nicht angelegt werden:',
			/** @type {Error} */ (fehler)?.message
		);
	}
	return database;
}

/**
 * Creates the indexes the app relies on (idempotent).
 * @param {Db} database
 */
async function ensureIndexes(database) {
	await Promise.all([
		database.collection('benutzer').createIndex({ email: 1 }, { unique: true }),
		database.collection('werke').createIndex({ userId: 1, erstelltAm: -1 }),
		// sessions and failed sign-ins are removed automatically by MongoDB after expiry
		database.collection('sessions').createIndex({ ablauf: 1 }, { expireAfterSeconds: 0 }),
		database.collection('fehlversuche').createIndex({ ablauf: 1 }, { expireAfterSeconds: 0 })
	]);
}
