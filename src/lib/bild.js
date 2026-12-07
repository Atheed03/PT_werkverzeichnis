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
 * Checks type and size of an uploaded photo.
 * @param {{ type: string, size: number }} datei
 * @returns {string} error message, empty if ok
 */
export function pruefeBild(datei) {
	if (!BILD_TYPEN.includes(datei.type))
		return 'Bitte wähle ein Foto im Format JPEG, PNG oder WebP.';
	if (datei.size > BILD_MAX_BYTES) return 'Das Foto ist zu gross (maximal 5 MB).';
	return '';
}
