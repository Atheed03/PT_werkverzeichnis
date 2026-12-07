import { page } from '$app/state';
import { uebersetze } from './uebersetze.js';

/**
 * Translates a key into the current language (from the layout data).
 * Reactive: components re-render when the language changes.
 * @param {string} schluessel
 * @param {Record<string, string | number>} [params]
 */
export function t(schluessel, params) {
	return uebersetze(sprache(), schluessel, params);
}

/** Current language ('de' or 'en'). */
export function sprache() {
	return /** @type {'de' | 'en'} */ (page.data?.sprache ?? 'de');
}

/**
 * Translated name of a technique. Techniques are stored in German;
 * unknown values (older data) are shown unchanged.
 * @param {string} technik
 */
export function technikName(technik) {
	const schluessel = `technik.${technik}`;
	const text = t(schluessel);
	return text === schluessel ? technik : text;
}

/**
 * Formats an ISO date (YYYY-MM-DD) for the current language.
 * @param {string | null} iso
 */
export function formatDatum(iso) {
	if (!iso) return '';
	const datum = new Date(iso + 'T00:00:00');
	return new Intl.DateTimeFormat(sprache() === 'en' ? 'en-GB' : 'de-CH', {
		day: 'numeric',
		month: sprache() === 'en' ? 'short' : '2-digit',
		year: 'numeric'
	}).format(datum);
}
