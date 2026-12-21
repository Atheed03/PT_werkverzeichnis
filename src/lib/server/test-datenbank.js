import { MongoClient } from 'mongodb';
import { createMemoryDb } from './memory-db.js';

/**
 * Database for the server tests (only used by *.test.js).
 * Without MONGODB_TEST_URI: in-memory store (fast, no setup).
 * With MONGODB_TEST_URI (CI): a real MongoDB, so differences such as
 * ObjectId vs. string are noticed (finding W2 of the test report).
 */
export const ECHTE_DB = !!process.env.MONGODB_TEST_URI;

/** @type {MongoClient | null} */
let client = null;

/** Returns an empty database for the next test. */
export async function frischeDb() {
	const uri = process.env.MONGODB_TEST_URI;
	if (!uri) return createMemoryDb();
	client ??= await new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect();
	// one database per test worker, so parallel test files do not interfere
	const db = client.db(`werkverzeichnis-test-${process.env.VITEST_POOL_ID ?? '0'}`);
	await db.dropDatabase();
	return /** @type {import('./memory-db.js').Db} */ (/** @type {unknown} */ (db));
}

export async function schliesseDb() {
	await client?.close();
	client = null;
}
