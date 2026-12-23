/**
 * One-time messages after a redirect ("flash messages"), stored in a short-lived
 * httpOnly cookie. Unlike URL parameters, nobody can put their own text into a
 * message with a prepared link.
 */

const COOKIE = 'meldung';
const ARTEN = /** @type {const} */ (['verkauft', 'geloescht', 'beispieldaten', 'rueckgaengig']);
const STATUS = ['verfuegbar', 'reserviert'];

/**
 * @typedef {Object} Meldung
 * @property {(typeof ARTEN)[number]} art
 * @property {string} [titel] title of the artwork
 * @property {string} [id] artwork id (for "undo")
 * @property {string} [vorher] status before the sale (for "undo")
 */

/**
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @param {Meldung} meldung
 */
export function setzeMeldung(cookies, meldung) {
	cookies.set(COOKIE, JSON.stringify(meldung), {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		maxAge: 60
	});
}

/**
 * Reads the message once and deletes it. Unknown or broken values are ignored.
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @returns {Meldung | null}
 */
export function holeMeldung(cookies) {
	const roh = cookies.get(COOKIE);
	if (!roh) return null;
	cookies.delete(COOKIE, { path: '/' });
	try {
		const m = JSON.parse(roh);
		if (!ARTEN.includes(m?.art)) return null;
		return {
			art: m.art,
			titel: typeof m.titel === 'string' ? m.titel.slice(0, 80) : '',
			id: typeof m.id === 'string' && /^[0-9a-f]{24}$/.test(m.id) ? m.id : undefined,
			vorher: STATUS.includes(m.vorher) ? m.vorher : 'verfuegbar'
		};
	} catch {
		return null;
	}
}
