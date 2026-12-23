import { describe, it, expect, vi } from 'vitest';

const seite = vi.hoisted(() => ({ page: { data: /** @type {any} */ ({ sprache: 'de' }) } }));
vi.mock('$app/state', () => seite);

const { t, sprache, technikName, formatDatum } = await import('./index.js');

describe('t / sprache', () => {
	it('übersetzt in die Sprache aus den Layout-Daten', () => {
		seite.page.data = { sprache: 'en' };
		expect(sprache()).toBe('en');
		expect(t('technik.Öl')).toBe('Oil');
		seite.page.data = {};
		expect(sprache()).toBe('de');
	});
});

describe('technikName', () => {
	it('übersetzt bekannte Techniken und zeigt unbekannte unverändert', () => {
		seite.page.data = { sprache: 'en' };
		expect(technikName('Aquarell')).toBe('Watercolour');
		expect(technikName('Holzschnitt')).toBe('Holzschnitt');
	});
});

describe('formatDatum', () => {
	it('formatiert ein ISO-Datum je nach Sprache', () => {
		seite.page.data = { sprache: 'de' };
		expect(formatDatum('2026-12-16')).toBe('16.12.2026');
		seite.page.data = { sprache: 'en' };
		expect(formatDatum('2026-12-16')).toBe('16 Dec 2026');
		expect(formatDatum(null)).toBe('');
	});
});
