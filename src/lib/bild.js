/**
 * Helpers for artwork photos (shared by browser and server).
 */

export const BILD_TYPEN = ['image/jpeg', 'image/png', 'image/webp'];
export const BILD_MAX_BYTES = 5 * 1024 * 1024;
export const BILD_MAX_KANTE = 1600;

/**
 * Target size for downscaling: keeps the aspect ratio, longest edge at most `max`.
 * Images that are already small enough are not enlarged.
 * @param {number} breite
 * @param {number} hoehe
 * @param {number} [max]
 */
export function zielGroesse(breite, hoehe, max = BILD_MAX_KANTE) {
	if (!(breite > 0) || !(hoehe > 0)) return { breite: 0, hoehe: 0 };
	const faktor = Math.min(1, max / Math.max(breite, hoehe));
	return { breite: Math.round(breite * faktor), hoehe: Math.round(hoehe * faktor) };
}

/**
 * Checks the first bytes of a file ("magic numbers"), because the type sent by
 * the browser can be anything. Only real JPEG, PNG and WebP files pass.
 * @param {Uint8Array} bytes
 * @param {string} typ
 */
export function passtZumTyp(bytes, typ) {
	const beginnt = (/** @type {number[]} */ folge, start = 0) =>
		bytes.length >= start + folge.length && folge.every((b, i) => bytes[start + i] === b);
	if (typ === 'image/jpeg') return beginnt([0xff, 0xd8, 0xff]);
	if (typ === 'image/png') return beginnt([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
	if (typ === 'image/webp') {
		return beginnt([0x52, 0x49, 0x46, 0x46]) && beginnt([0x57, 0x45, 0x42, 0x50], 8);
	}
	return false;
}

/**
 * Checks type and size of an uploaded photo.
 * @param {{ type: string, size: number }} datei
 * @returns {string} error key (see i18n), empty if ok
 */
export function pruefeBild(datei) {
	if (!BILD_TYPEN.includes(datei.type)) return 'f.bild_format';
	if (datei.size > BILD_MAX_BYTES) return 'f.bild_gross';
	return '';
}
