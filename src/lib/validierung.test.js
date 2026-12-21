import { describe, it, expect } from 'vitest';
import {
	zahl,
	validiereWerk,
	validiereSchritt1,
	validiereEinstellungen,
	validiereVerkaufsdatum,
	validiereRegistrierung,
	validiereAnmeldung,
	startStatus
} from './validierung.js';

const gueltig = {
	titel: 'Morgenlicht',
	technik: 'Acryl',
	breite: '60',
	hoehe: '80',
	jahr: '2026',
	faktor: '7.5',
	material: '100'
};

describe('zahl', () => {
	it('liest Zahlen mit Punkt oder Komma', () => {
		expect(zahl('7.5')).toBe(7.5);
		expect(zahl('7,5')).toBe(7.5);
	});

	it('gibt null für leere Eingaben und NaN für Text zurück', () => {
		expect(zahl('')).toBeNull();
		expect(zahl(null)).toBeNull();
		expect(zahl('abc')).toBeNaN();
		expect(zahl('12cm')).toBeNaN();
	});
});

describe('validiereWerk', () => {
	it('akzeptiert ein vollständiges Werk', () => {
		const r = validiereWerk(gueltig, { aktuellesJahr: 2026 });
		expect(r.ok).toBe(true);
		expect(r.werte).toMatchObject({ titel: 'Morgenlicht', breite: 60, hoehe: 80, faktor: 7.5 });
	});

	it('akzeptiert FormData', () => {
		const fd = new FormData();
		for (const [k, v] of Object.entries(gueltig)) fd.set(k, v);
		expect(validiereWerk(fd, { aktuellesJahr: 2026 }).ok).toBe(true);
	});

	it('verlangt Titel, Breite und Höhe', () => {
		const r = validiereWerk({ ...gueltig, titel: '  ', breite: '', hoehe: '' });
		expect(Object.keys(r.fehler).sort()).toEqual(['breite', 'hoehe', 'titel']);
	});

	it('lässt Jahr und Material leer zu', () => {
		const r = validiereWerk({ ...gueltig, jahr: '', material: '' });
		expect(r.ok).toBe(true);
		expect(r.werte.jahr).toBeNull();
		expect(r.werte.material).toBe(0);
	});

	it('lehnt Masse ausserhalb von 1–1000 cm ab', () => {
		expect(validiereWerk({ ...gueltig, breite: '0' }).fehler.breite).toBeDefined();
		expect(validiereWerk({ ...gueltig, hoehe: '1001' }).fehler.hoehe).toBeDefined();
		expect(validiereWerk({ ...gueltig, breite: 'sechzig' }).fehler.breite).toBe('f.breite_zahl');
	});

	it('lehnt ein Jahr in der Zukunft ab', () => {
		expect(
			validiereWerk({ ...gueltig, jahr: '2027' }, { aktuellesJahr: 2026 }).fehler.jahr
		).toBeDefined();
	});

	it('lehnt einen Faktor ausserhalb von 3–15 ab', () => {
		expect(validiereWerk({ ...gueltig, faktor: '2' }).fehler.faktor).toBeDefined();
		expect(validiereWerk({ ...gueltig, faktor: '16' }).fehler.faktor).toBeDefined();
	});

	it('liest Beschreibung und Versand (Wünsche aus dem Usability-Test)', () => {
		const r = validiereWerk({
			...gueltig,
			beschreibung: '  Auftrag für Familie Keller\r\nAbgabe März ',
			versand: '25,50'
		});
		expect(r.ok).toBe(true);
		expect(r.werte.beschreibung).toBe('Auftrag für Familie Keller\nAbgabe März');
		expect(r.werte.versand).toBe(25.5);
		expect(validiereWerk(gueltig).werte).toMatchObject({ beschreibung: '', versand: 0 });
	});

	it('begrenzt Beschreibung (1000 Zeichen) und Versand (0–10 000)', () => {
		expect(validiereWerk({ ...gueltig, beschreibung: 'x'.repeat(1000) }).ok).toBe(true);
		expect(validiereWerk({ ...gueltig, beschreibung: 'x'.repeat(1001) }).fehler.beschreibung).toBe(
			'f.beschreibung_lang'
		);
		expect(validiereWerk({ ...gueltig, versand: '-1' }).fehler.versand).toBe('f.versand_bereich');
		expect(validiereWerk({ ...gueltig, versand: '10001' }).fehler.versand).toBe(
			'f.versand_bereich'
		);
		expect(validiereWerk({ ...gueltig, versand: 'gratis' }).fehler.versand).toBe(
			'f.versand_bereich'
		);
		expect(validiereWerk({ ...gueltig, versand: '10000' }).ok).toBe(true);
	});

	it('akzeptiert nur Techniken aus der Liste (Befund B1)', () => {
		expect(validiereWerk({ ...gueltig, technik: 'Keramik' }).ok).toBe(true);
		expect(validiereWerk({ ...gueltig, technik: '' }).fehler.technik).toBe('f.technik');
		expect(validiereWerk({ ...gueltig, technik: 'x'.repeat(5000) }).fehler.technik).toBe(
			'f.technik'
		);
	});

	it('lehnt negatives Material ab', () => {
		expect(validiereWerk({ ...gueltig, material: '-5' }).fehler.material).toBeDefined();
	});
});

describe('startStatus', () => {
	it('erlaubt für neue Werke nur «geplant» oder «verfügbar»', () => {
		expect(startStatus('geplant')).toBe('geplant');
		expect(startStatus('verfuegbar')).toBe('verfuegbar');
		expect(startStatus('verkauft')).toBe('verfuegbar');
		expect(startStatus(null)).toBe('verfuegbar');
	});
});

describe('validiereSchritt1', () => {
	it('prüft nur die Felder von Schritt 1', () => {
		expect(validiereSchritt1({ titel: 'A', technik: 'Öl', breite: '10', hoehe: '10' })).toEqual({});
	});
});

describe('validiereEinstellungen', () => {
	/** @param {Record<string,string>} o */
	const fd = (o) => {
		const f = new FormData();
		for (const [k, v] of Object.entries(o)) f.set(k, v);
		return f;
	};

	it('akzeptiert gültige Einstellungen', () => {
		const r = validiereEinstellungen(fd({ standardfaktor: '7.5', waehrung: 'CHF', rundung: '5' }));
		expect(r.ok).toBe(true);
		expect(r.werte).toEqual({ standardfaktor: 7.5, waehrung: 'CHF', rundung: 5 });
	});

	it('lehnt unbekannte Werte ab', () => {
		const r = validiereEinstellungen(fd({ standardfaktor: '20', waehrung: 'GBP', rundung: '3' }));
		expect(Object.keys(r.fehler).sort()).toEqual(['rundung', 'standardfaktor', 'waehrung']);
	});

	it('kennt USD als Währung (Wunsch TP1)', () => {
		const r = validiereEinstellungen(fd({ standardfaktor: '7.5', waehrung: 'USD', rundung: '10' }));
		expect(r.ok).toBe(true);
	});
});

describe('validiereVerkaufsdatum', () => {
	const heute = new Date('2026-11-25T12:00:00');

	it('akzeptiert heute und vergangene Daten', () => {
		expect(validiereVerkaufsdatum('2026-11-25', heute)).toEqual({ datum: '2026-11-25' });
		expect(validiereVerkaufsdatum('2026-01-01', heute)).toEqual({ datum: '2026-01-01' });
	});

	it('lehnt Daten in der Zukunft und ungültige Eingaben ab', () => {
		expect(validiereVerkaufsdatum('2026-11-26', heute).fehler).toBe('f.datum_zukunft');
		expect(validiereVerkaufsdatum('25.11.2026', heute).fehler).toBeDefined();
		expect(validiereVerkaufsdatum(null, heute).fehler).toBeDefined();
	});

	it.each(['2026-02-30', '2026-02-29', '2026-04-31', '2026-13-01', '2026-00-10'])(
		'lehnt das unmögliche Datum %s ab (Befund B2)',
		(datum) => {
			expect(validiereVerkaufsdatum(datum, heute).fehler).toBe('f.datum_ungueltig');
		}
	);

	it('akzeptiert den 29. Februar in einem Schaltjahr', () => {
		expect(validiereVerkaufsdatum('2024-02-29', heute)).toEqual({ datum: '2024-02-29' });
	});
});

describe('validiereRegistrierung', () => {
	/** @param {Record<string,string>} o */
	const fd = (o) => {
		const f = new FormData();
		for (const [k, v] of Object.entries(o)) f.set(k, v);
		return f;
	};

	it('akzeptiert gültige Angaben und normalisiert die E-Mail', () => {
		const r = validiereRegistrierung(
			fd({ name: ' Kia ', email: ' Kia@Example.CH ', passwort: 'sicher123' })
		);
		expect(r.ok).toBe(true);
		expect(r.werte).toEqual({ name: 'Kia', email: 'kia@example.ch', passwort: 'sicher123' });
	});

	it('verlangt Name, gültige E-Mail und mindestens 8 Zeichen Passwort', () => {
		const r = validiereRegistrierung(fd({ name: '', email: 'kia@', passwort: 'kurz' }));
		expect(Object.keys(r.fehler).sort()).toEqual(['email', 'name', 'passwort']);
	});
});

describe('validiereAnmeldung', () => {
	it('verlangt E-Mail und Passwort', () => {
		const f = new FormData();
		expect(Object.keys(validiereAnmeldung(f).fehler).sort()).toEqual(['email', 'passwort']);
	});
});
