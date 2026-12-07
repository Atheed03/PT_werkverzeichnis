import { describe, it, expect } from 'vitest';
import { zielGroesse, pruefeBild, BILD_MAX_BYTES } from './bild.js';

describe('zielGroesse', () => {
	it('verkleinert Querformat auf die maximale Kante', () => {
		expect(zielGroesse(4000, 3000, 1600)).toEqual({ breite: 1600, hoehe: 1200 });
	});

	it('verkleinert Hochformat auf die maximale Kante', () => {
		expect(zielGroesse(3000, 4000, 1600)).toEqual({ breite: 1200, hoehe: 1600 });
	});

	it('vergrössert kleine Bilder nicht', () => {
		expect(zielGroesse(800, 600, 1600)).toEqual({ breite: 800, hoehe: 600 });
	});

	it('liefert 0 bei ungültigen Massen', () => {
		expect(zielGroesse(0, 600)).toEqual({ breite: 0, hoehe: 0 });
	});
});

describe('pruefeBild', () => {
	it('akzeptiert JPEG, PNG und WebP', () => {
		for (const type of ['image/jpeg', 'image/png', 'image/webp']) {
			expect(pruefeBild({ type, size: 1000 })).toBe('');
		}
	});

	it('lehnt andere Formate ab', () => {
		expect(pruefeBild({ type: 'application/pdf', size: 1000 })).toBe('f.bild_format');
		expect(pruefeBild({ type: 'image/gif', size: 1000 })).toBe('f.bild_format');
	});

	it('lehnt zu grosse Dateien ab', () => {
		expect(pruefeBild({ type: 'image/jpeg', size: BILD_MAX_BYTES + 1 })).toBe('f.bild_gross');
	});
});
