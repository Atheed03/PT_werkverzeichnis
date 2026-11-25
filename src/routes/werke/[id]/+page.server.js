import { error, fail, redirect } from '@sveltejs/kit';
import { ladeWerk, setzeStatus, loescheWerk, ladeEinstellungen } from '#lib/server/werke.js';
import { validiereVerkaufsdatum } from '#lib/validierung.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ params, url }) {
	const [werk, einstellungen] = await Promise.all([ladeWerk(params.id), ladeEinstellungen()]);
	if (!werk) error(404, 'Dieses Werk gibt es nicht (mehr).');
	return { werk, waehrung: einstellungen.waehrung, meldung: url.searchParams.get('meldung') };
}

/** @type {import('./$types').Actions} */
export const actions = {
	verkauft: async ({ request, params }) => {
		const daten = await request.formData();
		const { datum, fehler } = validiereVerkaufsdatum(daten.get('verkauftAm'));
		if (fehler) return fail(400, { aktion: 'verkauft', fehler });

		const werk = await ladeWerk(params.id);
		if (!werk) error(404, 'Dieses Werk gibt es nicht (mehr).');
		await setzeStatus(params.id, 'verkauft', datum);
		redirect(303, `/?meldung=verkauft&titel=${encodeURIComponent(werk.titel)}`);
	},

	verfuegbar: async ({ params }) => {
		if (!(await setzeStatus(params.id, 'verfuegbar')))
			error(404, 'Dieses Werk gibt es nicht (mehr).');
		redirect(303, `/werke/${params.id}?meldung=verfuegbar`);
	},

	loeschen: async ({ params }) => {
		const werk = await ladeWerk(params.id);
		if (!werk) error(404, 'Dieses Werk gibt es nicht (mehr).');
		if (!(await loescheWerk(params.id)))
			return fail(500, { aktion: 'loeschen', fehler: 'Löschen fehlgeschlagen.' });
		redirect(303, `/?meldung=geloescht&titel=${encodeURIComponent(werk.titel)}`);
	}
};
