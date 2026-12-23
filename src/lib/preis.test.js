import { describe, it, expect } from 'vitest';
import { berechnePreis, runden, formatBetrag, faktorStufe, aehnlicheWerke } from './preis.js';

describe('berechnePreis', () => {
	it('berechnet das Beispiel aus dem Mockup (60 × 80, Faktor 7.5, Material 100)', () => {
		expect(berechnePreis({ breite: 60, hoehe: 80, faktor: 7.5, material: 100 })).toEqual({
			groesse: 1050,
			material: 100,
			total: 1150,
			versand: 0,
			mitVersand: 1150
		});
	});

	it('berechnet den Schnellrechner-Fall (40 × 50, Material 60)', () => {
		expect(berechnePreis({ breite: 40, hoehe: 50, faktor: 7.5, material: 60 }).total).toBe(735);
	});

	it('rundet auf den Rundungsschritt', () => {
		expect(
			berechnePreis({ breite: 33, hoehe: 41, faktor: 7, material: 0, rundung: 50 }).total
		).toBe(500);
	});

	it('behandelt fehlendes Material als 0', () => {
		expect(berechnePreis({ breite: 10, hoehe: 10, faktor: 5 }).total).toBe(100);
	});

	it('behandelt ungültige und negative Werte als 0 statt NaN', () => {
		const r = berechnePreis({ breite: NaN, hoehe: -5, faktor: 7.5, material: -20 });
		expect(r).toEqual({ groesse: 0, material: 0, total: 0, versand: 0, mitVersand: 0 });
	});

	it('rechnet den Versand zum Preis für die Kundschaft dazu, ohne ihn zu runden (Wunsch TP1)', () => {
		const r = berechnePreis({
			breite: 50,
			hoehe: 70,
			faktor: 7.5,
			material: 83,
			rundung: 5,
			versand: 27.5
		});
		expect(r.total).toBe(985);
		expect(r.versand).toBe(27.5);
		expect(r.mitVersand).toBe(1012.5);
	});
});

describe('runden', () => {
	it('rundet auf den nächsten Schritt', () => {
		expect(runden(737, 5)).toBe(735);
		expect(runden(738, 5)).toBe(740);
	});

	it('verwendet Schritt 1 bei ungültigem Schritt', () => {
		expect(runden(12.4, 0)).toBe(12);
	});
});

describe('formatBetrag', () => {
	it('setzt Schweizer Tausendertrennzeichen', () => {
		expect(formatBetrag(1150)).toBe("CHF 1'150");
		expect(formatBetrag(1234567)).toBe("CHF 1'234'567");
	});

	it('zeigt Rappen nur bei nicht ganzen Beträgen', () => {
		expect(formatBetrag(735)).toBe('CHF 735');
		expect(formatBetrag(12.5)).toBe('CHF 12.50');
	});

	it('verwendet im Englischen Kommas als Tausendertrennzeichen', () => {
		expect(formatBetrag(1150, 'CHF', 'en')).toBe('CHF 1,150');
	});

	it('unterstützt andere Währungen', () => {
		expect(formatBetrag(900, 'EUR')).toBe('EUR 900');
	});
});

describe('faktorStufe', () => {
	it('ordnet den Faktor einer Stufe zu', () => {
		expect(faktorStufe(3)).toBe('stufe.einstieg');
		expect(faktorStufe(7.5)).toBe('stufe.fortgeschritten');
		expect(faktorStufe(15)).toBe('stufe.etabliert');
	});
});

describe('aehnlicheWerke', () => {
	const werke = [
		{ titel: 'Klein', breite: 20, hoehe: 20 },
		{ titel: 'Mittel', breite: 50, hoehe: 70 },
		{ titel: 'Gross', breite: 100, hoehe: 120 }
	];

	it('liefert die Werke mit der ähnlichsten Grösse', () => {
		expect(aehnlicheWerke(werke, 60, 80).map((w) => w.titel)).toEqual(['Mittel', 'Gross']);
	});

	it('liefert eine leere Liste ohne Masse', () => {
		expect(aehnlicheWerke(werke, 0, 0)).toEqual([]);
	});
});
