import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: {
		description:
			'Connection string for MongoDB Atlas. Optional in dev (falls back to in-memory store).',
		schema: (value) => value || undefined
	},
	MONGODB_DB: {
		description: 'Database name (default: werkverzeichnis).',
		schema: (value) => value || 'werkverzeichnis'
	}
});
