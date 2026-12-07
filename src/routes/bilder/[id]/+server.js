import { error } from '@sveltejs/kit';
import { ladeBild } from '#lib/server/bilder.js';
import { benutzerId } from '#lib/server/benutzer.js';

/** @type {import('./$types').RequestHandler} */
export async function GET({ params, locals }) {
	const bild = await ladeBild(benutzerId(locals), params.id);
	if (!bild) error(404, 'f.bild_nicht_gefunden');
	return new Response(/** @type {BodyInit} */ (/** @type {unknown} */ (bild.daten)), {
		headers: {
			'content-type': bild.typ,
			// a new photo gets a new id, so the browser may cache this one for a long time
			'cache-control': 'private, max-age=31536000, immutable'
		}
	});
}
