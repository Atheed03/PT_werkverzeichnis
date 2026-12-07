import { describe, it, expect } from 'vitest';
import { gueltigesDesign } from './darstellung.js';

describe('gueltigesDesign', () => {
	it('übernimmt gültige Werte', () => {
		expect(gueltigesDesign('dunkel')).toBe('dunkel');
		expect(gueltigesDesign('hell')).toBe('hell');
	});

	it('fällt bei unbekannten oder fehlenden Werten auf «system» zurück', () => {
		expect(gueltigesDesign('lila')).toBe('system');
		expect(gueltigesDesign(undefined)).toBe('system');
	});
});
