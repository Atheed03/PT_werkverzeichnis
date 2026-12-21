import { describe, it, expect, vi, beforeEach } from 'vitest';

// Whitebox: every branch of getDb()/connect() with a fake MongoClient.
const zustand = vi.hoisted(() => ({
	dev: true,
	uri: /** @type {string | undefined} */ (undefined),
	verbindungKlappt: true,
	indexeKlappen: true,
	/** @type {Array<{ uri: string, optionen: any }>} */
	clients: []
}));

vi.mock('$app/env', () => ({
	get dev() {
		return zustand.dev;
	}
}));
vi.mock('$app/env/private', () => ({
	get MONGODB_URI() {
		return zustand.uri;
	},
	MONGODB_DB: 'werkverzeichnis'
}));
vi.mock('mongodb', async (original) => ({
	...(await original()),
	MongoClient: class {
		/** @param {string} uri @param {any} optionen */
		constructor(uri, optionen) {
			zustand.clients.push({ uri, optionen });
		}
		async connect() {
			if (!zustand.verbindungKlappt) throw new Error('bad auth : authentication failed');
		}
		db() {
			return {
				name: 'echte-db',
				collection: () => ({
					createIndex: async () => {
						if (!zustand.indexeKlappen) throw new Error('not authorized');
						return 'ok';
					}
				})
			};
		}
	}
}));

/** Fresh module per test, because db.js caches the connection. */
async function frischesGetDb() {
	vi.resetModules();
	return (await import('./db.js')).getDb;
}

beforeEach(() => {
	Object.assign(zustand, {
		dev: true,
		uri: undefined,
		verbindungKlappt: true,
		indexeKlappen: true,
		clients: []
	});
	vi.spyOn(console, 'warn').mockImplementation(() => {});
	vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('getDb', () => {
	it('verwendet im Dev-Modus ohne MONGODB_URI den In-Memory-Speicher', async () => {
		const getDb = await frischesGetDb();
		const db = await getDb();
		await db.collection('werke').insertOne({ titel: 'Test' });
		expect(await db.collection('werke').countDocuments({})).toBe(1);
		expect(zustand.clients).toHaveLength(0);
		expect(console.warn).toHaveBeenCalled();
	});

	it('bricht in Produktion ohne MONGODB_URI ab, versucht es beim nächsten Aufruf aber neu', async () => {
		zustand.dev = false;
		const getDb = await frischesGetDb();
		await expect(getDb()).rejects.toThrow('MONGODB_URI ist nicht gesetzt.');
		zustand.uri = 'mongodb+srv://beispiel';
		await expect(getDb()).resolves.toMatchObject({ name: 'echte-db' });
	});

	it('verbindet mit kurzem Timeout und merkt sich die Verbindung', async () => {
		zustand.uri = 'mongodb+srv://beispiel';
		const getDb = await frischesGetDb();
		const [a, b] = await Promise.all([getDb(), getDb()]);
		expect(a).toBe(b);
		await getDb();
		expect(zustand.clients).toEqual([
			{ uri: 'mongodb+srv://beispiel', optionen: { serverSelectionTimeoutMS: 5000 } }
		]);
	});

	it('speichert eine fehlgeschlagene Verbindung nicht (Fall «bad auth» vom 16.12.)', async () => {
		zustand.uri = 'mongodb+srv://beispiel';
		zustand.verbindungKlappt = false;
		const getDb = await frischesGetDb();
		await expect(getDb()).rejects.toThrow('bad auth');
		expect(console.error).toHaveBeenCalledWith(
			'[db] Verbindung zu MongoDB fehlgeschlagen:',
			'bad auth : authentication failed'
		);
		zustand.verbindungKlappt = true;
		await expect(getDb()).resolves.toMatchObject({ name: 'echte-db' });
		expect(zustand.clients).toHaveLength(2);
	});

	it('funktioniert weiter, wenn die Indexe nicht angelegt werden können', async () => {
		zustand.uri = 'mongodb+srv://beispiel';
		zustand.indexeKlappen = false;
		const getDb = await frischesGetDb();
		await expect(getDb()).resolves.toMatchObject({ name: 'echte-db' });
		expect(console.warn).toHaveBeenCalledWith(
			'[db] Indexe konnten nicht angelegt werden:',
			'not authorized'
		);
	});
});
