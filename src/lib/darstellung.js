/** Appearance options (stored in a cookie, applied on <html data-design>). */
export const DESIGNS = /** @type {const} */ (['system', 'hell', 'dunkel']);
export const DESIGN_COOKIE = 'design';

/**
 * Returns a valid design value, falling back to 'system'.
 * @param {string | null | undefined} wert
 * @returns {(typeof DESIGNS)[number]}
 */
export function gueltigesDesign(wert) {
	return DESIGNS.find((d) => d === wert) ?? 'system';
}
