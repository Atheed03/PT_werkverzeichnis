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
	if (!db) db = connect();
	return db;
}

async function connect() {
	if (!MONGODB_URI) {
		if (!dev) throw new Error('MONGODB_URI ist nicht gesetzt.');
		console.warn('[db] MONGODB_URI fehlt – verwende In-Memory-Speicher (nur Entwicklung).');
		return createMemoryDb();
	}
	const client = new MongoClient(MONGODB_URI);
	await client.connect();
	const database = client.db(MONGODB_DB);
	await ensureIndexes(database);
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
		// sessions are removed automatically by MongoDB after expiry
		database.collection('sessions').createIndex({ ablauf: 1 }, { expireAfterSeconds: 0 })
	]);
}
