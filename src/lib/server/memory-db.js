/**
 * Minimal in-memory replacement for the MongoDB collections used in this app.
 * Only for local development without MONGODB_URI. Supports equality filters,
 * single-field sort, $set updates and upsert.
 */

/** @typedef {import('mongodb').Db} Db */

/** @returns {Db} */
export function createMemoryDb() {
	/** @type {Map<string, any[]>} */
	const collections = new Map();
	const db = {
		/** @param {string} name */
		collection(name) {
			if (!collections.has(name)) collections.set(name, []);
			return createCollection(/** @type {any[]} */ (collections.get(name)));
		}
	};
	return /** @type {Db} */ (/** @type {unknown} */ (db));
}

/** @param {any[]} docs */
function createCollection(docs) {
	return {
		/** @param {Record<string, any>} [filter] */
		find(filter = {}) {
			let result = docs.filter((d) => matches(d, filter));
			const cursor = {
				/** @param {Record<string, 1 | -1>} sort */
				sort(sort) {
					const [[key, dir]] = Object.entries(sort);
					result = [...result].sort((a, b) => (a[key] > b[key] ? dir : a[key] < b[key] ? -dir : 0));
					return cursor;
				},
				async toArray() {
					return result.map((d) => ({ ...d }));
				}
			};
			return cursor;
		},
		/** @param {Record<string, any>} filter */
		async findOne(filter) {
			const d = docs.find((x) => matches(x, filter));
			return d ? { ...d } : null;
		},
		/** @param {Record<string, any>} filter */
		async countDocuments(filter = {}) {
			return docs.filter((d) => matches(d, filter)).length;
		},
		/** @param {Record<string, any>} doc */
		async insertOne(doc) {
			const { ObjectId } = await import('mongodb');
			const neu = { _id: new ObjectId(), ...doc };
			if (docs.some((d) => String(d._id) === String(neu._id))) {
				throw Object.assign(new Error('duplicate key'), { code: 11000 });
			}
			docs.push(neu);
			return { insertedId: neu._id };
		},
		/**
		 * @param {Record<string, any>} filter
		 * @param {{ $set: Record<string, any> }} update
		 * @param {{ upsert?: boolean }} [options]
		 */
		async updateOne(filter, update, options = {}) {
			const d = docs.find((x) => matches(x, filter));
			if (d) {
				Object.assign(d, update.$set);
				return { matchedCount: 1 };
			}
			if (options.upsert) docs.push({ ...filter, ...update.$set });
			return { matchedCount: 0 };
		},
		async createIndex() {
			return 'memory';
		},
		/** @param {Record<string, any>} filter */
		async deleteOne(filter) {
			const i = docs.findIndex((x) => matches(x, filter));
			if (i >= 0) docs.splice(i, 1);
			return { deletedCount: i >= 0 ? 1 : 0 };
		}
	};
}

/**
 * @param {Record<string, any>} doc
 * @param {Record<string, any>} filter
 */
function matches(doc, filter) {
	return Object.entries(filter).every(([k, v]) => String(doc[k]) === String(v));
}
