# Testbericht Werkverzeichnis

Stand: 21.12.2026 · Getestete Version: Branch `chore/tests-qualitaetssicherung` auf Basis von `main` (`99c0ec0`) · App: https://werkverzeichnis-atheed.netlify.app

## Zusammenfassung

Die App wurde mit sieben Testarten geprüft: Unit-, Whitebox-, Blackbox-, End-to-End-, Smoke-, UI/UX- und Penetrationstests. Alle Tests sind automatisiert und laufen bei jedem Pull Request in GitHub Actions. Ein zusätzlicher Smoke-Test prüft die Live-App nach jedem Deploy und jeden Morgen.

| Kennzahl                                                              | Vorher        | Nachher                                                             |
| --------------------------------------------------------------------- | ------------- | ------------------------------------------------------------------- |
| Automatisierte Tests                                                  | 58            | **297** (134 Vitest, 163 Playwright)                                |
| Abdeckung Logik und Server (Anweisungen / Zweige)                     | 41 % / 48 %   | **98 % / 92 %**                                                     |
| Testarten in der CI                                                   | Unit          | Unit, Whitebox, Blackbox, E2E, Smoke, UI/UX, Sicherheit             |
| WCAG-2.2-AA-Verstösse (axe, 26 Bildschirmzustände, Handy und Desktop) | nicht geprüft | **1 Regel** (Befund U1)                                             |
| Lighthouse Login (mobil, Produktions-Build)                           | nicht geprüft | Performance 98 · Barrierefreiheit 100 · Best Practices 100 · SEO 91 |
| Bekannte Schwachstellen in Abhängigkeiten (`npm audit`)               | –             | 0                                                                   |

Ergebnis: Alle Kernfunktionen arbeiten korrekt, auch alle vier Aufgaben aus dem Usability-Test. Der Zugriff auf fremde Daten ist sicher. Gefunden wurden **14 Befunde**, keiner davon kritisch oder hoch (Liste unten). Bekannte Befunde sind in den Tests mit `test.fail` bzw. `it.fails` und ihrer ID markiert. Sobald ein Befund behoben ist, meldet der Test das, und die Markierung wird entfernt.

**Gesamtbewertung: 86 von 100 Punkten** (Herleitung am Schluss).

## Testkonzept

```
                 ┌───────────────┐
                 │  Smoke (live) │  10   nach jedem Deploy, täglich
               ┌─┴───────────────┴─┐
               │ E2E · UI/UX · Pen │  94   echter Browser (Chrome, iPhone-Grösse)
             ┌─┴───────────────────┴─┐
             │  Blackbox über HTTP   │  59   Äquivalenzklassen und Grenzwerte
           ┌─┴───────────────────────┴─┐
           │  Unit- und Whitebox-Tests │ 134   Vitest, Abdeckung 98 %
           └───────────────────────────┘
```

| Testart     | Frage                                                            | Werkzeug                                            | Ort                                                    |
| ----------- | ---------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------ |
| Unit        | Rechnet und prüft jede Funktion richtig?                         | Vitest                                              | `src/**/*.test.js`                                     |
| Whitebox    | Ist jeder Zweig im Server-Code durchlaufen?                      | Vitest + Abdeckung (v8), In-Memory-DB, Mocks        | `src/lib/server/*.test.js`, `src/hooks.server.test.js` |
| Blackbox    | Verhält sich die App laut Spezifikation, ohne Blick in den Code? | Playwright (HTTP)                                   | `tests/blackbox/`                                      |
| End-to-End  | Schaffen Nutzerinnen ihre Aufgaben von Anfang bis Ende?          | Playwright (Chrome, 402 × 874 px)                   | `tests/e2e/`                                           |
| Smoke       | Lebt die ausgelieferte App?                                      | Playwright, nur lesend                              | `tests/smoke/`                                         |
| UI/UX       | Barrierefrei, mobil bedienbar, hell und dunkel?                  | axe-core, Playwright, Lighthouse, Bildschirm-Review | `tests/ui/`                                            |
| Penetration | Halten Zugriffsschutz, Sessions und Eingaben Angriffen stand?    | Playwright, curl, `npm audit`, Code-Review          | `tests/sicherheit/`, `tests/smoke/produktion.spec.js`  |

**Testumgebung:** Die Browser-Tests laufen gegen den Dev-Server mit In-Memory-Datenbank, damit keine Testdaten in MongoDB Atlas landen. Jeder Test legt sein eigenes Konto an, die Tests sind deshalb unabhängig. Schutzmechanismen, die SvelteKit nur im Produktions-Build einschaltet (CSRF-Prüfung), werden gegen den Produktions-Build (`vite preview`) und die Live-App geprüft.

**Ausführen:**

```bash
npm run test:coverage   # Unit + Whitebox mit Abdeckungsbericht (coverage/index.html)
npm run test:e2e        # alle Browser-Tests (startet Dev-Server und Produktions-Build)
BASE_URL=https://werkverzeichnis-atheed.netlify.app npm run test:smoke   # Live-App
```

## 1 Unit-Tests

Bestehende Tests (Preisformel, Validierung, Passwort, Bild, Darstellung, Übersetzung) wurden um die Server-Module ergänzt: Werke, Sessions, Fotos, Cookies, Datenbankverbindung, Server-Hook und `t()`.

| Bereich                                           | Beispiele                                                                                                                    | Tests          |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Preis und Validierung                             | Formel, Rundung, Komma als Dezimalzeichen, alle Fehlermeldungen                                                              | 58 (bestehend) |
| Werke (`werke.test.js`)                           | Preis beim Speichern, Rundung aus Einstellungen, Filter, Sortierung, Status, Foto ersetzen/löschen, Beispieldaten nur einmal | 21             |
| Login und Sessions (`auth.test.js`)               | nur Hash gespeichert, doppelte E-Mail, abgelaufene Session, Abmelden                                                         | 11             |
| Fotos (`bilder.test.js`)                          | Bytes unverändert, 5-MB-Grenze, SVG abgelehnt                                                                                | 7              |
| Cookies, Weiterleitung (`session-cookie.test.js`) | Cookie-Flags, Open-Redirect-Schutz                                                                                           | 13             |
| Datenbank (`db.test.js`)                          | Dev ohne DB, Fehler «bad auth» nicht zwischengespeichert, Indexe                                                             | 5              |
| Server-Hook (`hooks.server.test.js`)              | Zugriffsschutz, ungültige Cookies, DB weg → Login statt Fehler 500                                                           | 16             |
| Sprache (`i18n/index.test.js`)                    | Übersetzen, Datumsformat                                                                                                     | 3              |

**Ergebnis:** 131 bestanden, 3 erwartete Fehlschläge (Befund S1).

## 2 Whitebox-Tests

Ziel war, jeden Zweig im Server-Code mindestens einmal zu durchlaufen. Die Datenbank wird dafür durch die In-Memory-Variante ersetzt, der MongoDB-Treiber durch eine Attrappe. So lassen sich auch Fehlerfälle erzwingen, z. B. eine falsche Anmeldung bei Atlas wie beim Ausfall am 16.12. oder ein gleichzeitiger Doppel-Eintrag (Fehler 11000).

| Datei                                                                                                                          | Anweisungen | Zweige   | Funktionen |
| ------------------------------------------------------------------------------------------------------------------------------ | ----------- | -------- | ---------- |
| `preis.js`                                                                                                                     | 97 %        | 91 %     | 100 %      |
| `validierung.js`                                                                                                               | 95 %        | 87 %     | 100 %      |
| `server/auth.js`, `bilder.js`, `passwort.js`, `session-cookie.js`, `benutzer.js`, `bild.js`, `darstellung.js`, `i18n/index.js` | 100 %       | 100 %    | 100 %      |
| `server/werke.js`                                                                                                              | 100 %       | 94 %     | 100 %      |
| `server/db.js`                                                                                                                 | 100 %       | 88 %     | 100 %      |
| `hooks.server.js`                                                                                                              | 100 %       | 100 %    | 100 %      |
| `i18n/uebersetze.js`                                                                                                           | 100 %       | 92 %     | 100 %      |
| **Gesamt**                                                                                                                     | **98 %**    | **92 %** | **99 %**   |

Die CI bricht ab, wenn die Abdeckung unter 90 % (Zweige 85 %) fällt. Svelte-Komponenten sind hier nicht eingerechnet, sie werden durch die E2E- und UI-Tests abgedeckt.

**Code-Review:** Zusätzlich wurde der Server-Code gelesen. Positiv: jede Abfrage filtert nach `userId`, keine `{@html}`-Ausgaben, Fehler werden geloggt, ohne Details an den Browser zu geben. Befunde W1 und W2 siehe unten.

## 3 Blackbox-Tests

Grundlage sind nur die Regeln aus Oberfläche und Dokumentation (Pflichtfelder, erlaubte Bereiche). Die Testfälle stammen aus Äquivalenzklassen (gültig/ungültig) und Grenzwerten (knapp darunter, genau auf, knapp darüber). Sie werden über HTTP an die Formular-Aktionen geschickt, wie es der Browser tut.

| Formular                  | Testfälle | Beispiele für Grenzwerte                                                                                                                                                |
| ------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Werk erfassen             | 33        | Titel 80/81 Zeichen; Breite 0, 0.1, 1000, 1000.1; Jahr 1899/1900, aktuelles/nächstes Jahr; Faktor 2.9/3/15/15.1; Material −1/0/100 000/100 001; `50,5` mit Komma; `1e3` |
| Verkaufsdatum             | 7         | heute, morgen, `16.12.2026`, Monat 13, 30. Februar                                                                                                                      |
| Registrieren und Anmelden | 12        | Name 60/61; Passwort 7/8/200/201; E-Mail ohne Domain; gleiche E-Mail in Grossbuchstaben                                                                                 |
| Einstellungen             | 7         | Faktor 2.9/3/15/15.1; Währung USD; Rundung 7                                                                                                                            |

**Ergebnis:** 57 bestanden, 2 Befunde: Technik ausserhalb der Liste wird angenommen (B1), der 30. Februar gilt als gültiges Verkaufsdatum (B2).

## 4 End-to-End-Tests

Komplette Abläufe in Chrome mit Handy-Bildschirm (402 × 874 px, wie das Figma-Mockup), auf Deutsch (de-CH).

| Nr. | Ablauf                                                                      | Ergebnis |
| --- | --------------------------------------------------------------------------- | -------- |
| E1  | Registrieren → leeres Verzeichnis → Beispieldaten laden                     | ✓        |
| E2  | Geschützte Seite als Gast → Login → zurück zur gewünschten Seite            | ✓        |
| A1  | Neues Werk «Abendrot» 50 × 70 cm, Rahmen CHF 80 → CHF 980                   | ✓        |
| A2  | «Stille Stunde» als verkauft markieren → Meldung → wieder verfügbar         | ✓        |
| A3  | Schnellrechner 40 × 40 cm + CHF 50 → CHF 650, Faktor 10 → CHF 850           | ✓        |
| A4  | Filter «Verfügbar» zeigt nur 3 Werke                                        | ✓        |
| E3  | Werk bearbeiten → Preis neu berechnet (CHF 680)                             | ✓        |
| E4  | Werk löschen, zuerst abbrechen, dann bestätigen                             | ✓        |
| E5  | Foto hochladen → im Browser verkleinert und in JPEG umgewandelt → angezeigt | ✓        |
| E6  | Leeres Formular → Felder als fehlerhaft markiert                            | ✓        |
| E7  | Dunkelmodus wählen → bleibt nach Neuladen                                   | ✓        |
| E8  | Englisch wählen → Oberfläche englisch, `lang="en"`                          | ✓        |
| E9  | Abmelden → Seiten nicht mehr erreichbar                                     | ✓        |

A1–A4 sind die Aufgaben aus dem Usability-Test vom 16.12. Sie laufen jetzt bei jeder Änderung automatisch mit.

## 5 Smoke-Tests

Kurze Prüfung, ob die ausgelieferte App grundsätzlich funktioniert. Die Tests sind nur lesend (kein Konto, keine Daten) und laufen deshalb gefahrlos gegen die Live-App: nach jedem Merge in `main`, täglich um 06:17 und von Hand ([`smoke-live.yml`](../../.github/workflows/smoke-live.yml)).

| Nr. | Prüfung                                                                              |
| --- | ------------------------------------------------------------------------------------ |
| S01 | Login lädt in unter 3 s (live 6 s), ohne Konsolenfehler und ohne fehlende Dateien    |
| S02 | Registrieren lädt                                                                    |
| S03 | Geschützte Seiten leiten Gäste zum Login um                                          |
| S04 | Sprachwechsel auf der Login-Seite                                                    |
| S05 | Live: Datenbank antwortet. Lokal ohne Datenbank: verständliche Meldung statt Absturz |

S05 hätte den Ausfall vom 16.12. (falsches Datenbank-Passwort in Netlify) sofort gemeldet.

**Ergebnis live (21.12.2026, GitHub Actions):** 10 von 10 bestanden. Die Datenbank ist verbunden, CSRF-Schutz und HSTS sind aktiv, die Sicherheits-Header fehlen auch live (S3).

## 6 UI/UX-Tests

**Automatisch:**

| Nr.  | Prüfung                                                                                                | Ergebnis                  |
| ---- | ------------------------------------------------------------------------------------------------------ | ------------------------- |
| U01  | axe-core, WCAG 2.2 AA, 13 Bildschirme (inkl. Dialog und Fehlermeldungen) × hell/dunkel × Handy/Desktop | ✓ bis auf eine Regel (U1) |
| U02  | Kein seitliches Scrollen                                                                               | ✓                         |
| U03  | Tippflächen mindestens 24 × 24 px (WCAG 2.5.8)                                                         | ✓                         |
| U03b | Tippflächen mindestens 44 × 44 px (Apple, Mockup)                                                      | ✗ Befund U2               |
| U04  | Eingabefelder mit mindestens 16 px Schrift                                                             | ✗ Befund U3               |
| U05  | Alles per Tastatur erreichbar, Fokus sichtbar                                                          | ✓                         |
| U06  | Untere Navigation verdeckt kein Werk                                                                   | ✓                         |
| U07  | Sichtbarer Text ist Teil des Namens für Screenreader                                                   | ✗ Befund U1               |

Kontraste sind in beiden Modi ausreichend (axe-Regel `color-contrast` bestanden).

**Lighthouse** (Login, Produktions-Build, mobil mit simuliertem 4G): Performance 98, Barrierefreiheit 100, Best Practices 100, SEO 91 (Meta-Beschreibung fehlt). Erste Anzeige nach 2.0 s, keine Layout-Verschiebung.

**Bildschirm-Review** nach Nielsens Heuristiken, alle Bildschirme hell und dunkel:

![Alle Bildschirme hell](bildschirme-hell.jpg)
![Alle Bildschirme dunkel](bildschirme-dunkel.jpg)

Stärken: Status jederzeit sichtbar (Zähler, Badges, Bestätigungen), Sprache der Nutzerinnen (CHF, Masse in cm, Schweizer Schreibweise), Fehler werden verhindert (Bestätigungsdialoge, Live-Berechnung) und klar erklärt (Meldung direkt unter dem Feld). Schwächen siehe U4 und U5, beide auch im Usability-Test aufgefallen.

## 7 Penetrationstest

Vorgehen nach OWASP Top 10 (2021): automatisierte Angriffe mit Playwright und curl, Code-Review, `npm audit`, Suche nach Geheimnissen in der Git-Historie und im Browser-Code.

| Nr. | Angriff                                                                      | Ergebnis                                                    |
| --- | ---------------------------------------------------------------------------- | ----------------------------------------------------------- |
| P01 | Als Gast geschützte Seiten, Fotos und Aktionen aufrufen                      | ✓ abgewiesen                                                |
| P02 | IDOR: fremdes Werk lesen, bearbeiten, verkaufen, löschen; fremdes Foto laden | ✓ alle 404, Daten unverändert                               |
| P03 | Mass Assignment: `userId`, `status`, `preis`, `_id` im Formular mitschicken  | ✓ ignoriert, Preis wird neu berechnet                       |
| P04 | CSRF: Formular von fremder Seite, Origin `null`, ohne Origin                 | ✓ 403 (im Produktions-Build)                                |
| P05 | Gespeichertes XSS über Titel, Technik und Link-Parameter                     | ✓ als Text angezeigt, nichts ausgeführt                     |
| P06 | Code über Cookies in `<html>` einschleusen                                   | ✓ ungültige Werte ersetzt                                   |
| P07 | NoSQL-Injection (`{"$ne":null}`, `email[$ne]`) im Login und in IDs           | ✓ wirkungslos                                               |
| P08 | Session-Cookie untersuchen                                                   | ✓ HttpOnly, SameSite=Lax, 256-Bit-Token, in der DB nur Hash |
| P09 | Altes Token nach dem Abmelden wiederverwenden                                | ✓ abgewiesen                                                |
| P10 | Gefälschtes Token                                                            | ✓ abgewiesen und gelöscht                                   |
| P11 | Herausfinden, ob eine E-Mail existiert (Meldung, Antwortzeit)                | ✓ gleiche Meldung, gleiche Zeit                             |
| P12 | Brute Force: 25 Fehlversuche hintereinander                                  | ✗ keine Bremse (S2)                                         |
| P13 | Open Redirect über `?ziel=https://…`, `//…`, `javascript:`                   | ✓ abgewiesen                                                |
| P14 | Open Redirect über `?ziel=/\boese.example`, mit und ohne JavaScript          | ✓ SvelteKit stoppt es, aber Fehlerseite (S1)                |
| P15 | Sicherheits-Header (CSP, Clickjacking, MIME-Sniffing)                        | ✗ fehlen (S3)                                               |
| P16 | Fehlerseiten auf technische Details untersuchen                              | ✓ keine Stacktraces                                         |
| P17 | SVG mit Script hochladen                                                     | ✓ abgelehnt                                                 |
| P18 | HTML-Datei als `image/jpeg` getarnt hochladen                                | ✗ angenommen (S4)                                           |
| P19 | Geheimnisse im Browser-Code                                                  | ✓ keine                                                     |
| P20 | HTTPS und HSTS (live)                                                        | ✓ Netlify setzt HSTS                                        |
| –   | `npm audit` (alle Abhängigkeiten)                                            | ✓ 0 Schwachstellen                                          |
| –   | Git-Historie nach Connection Strings und Passwörtern durchsucht              | ✓ nichts gefunden                                           |

## Befunde

Schweregrad nach Auswirkung und Ausnutzbarkeit: **hoch** (sofort beheben), **mittel** (vor der Abgabe beheben), **niedrig** (beheben, wenn Zeit bleibt), **info** (bewusst so belassen oder nur dokumentieren).

| ID  | Befund                                                                                                                                                                      | Schwere | Empfehlung                                                                                                                                 |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| S2  | Keine Begrenzung von Login-Versuchen: Passwörter lassen sich durchprobieren.                                                                                                | mittel  | Fehlversuche pro E-Mail und IP in MongoDB zählen (TTL-Index), nach 5 Versuchen 15 Minuten sperren, Status 429.                             |
| S3  | Keine Sicherheits-Header: Seite liesse sich in fremde Seiten einbetten (Clickjacking), kein Schutz vor fremden Skripten.                                                    | mittel  | `kit.csp` in der SvelteKit-Konfiguration, dazu `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'` in `hooks.server.js`. |
| U1  | «DE»/«EN» heissen für Screenreader «Deutsch»/«English», «Neu» heisst «Neues Werk erfassen». Sprachsteuerung («Tippe auf DE») findet die Knöpfe nicht (WCAG 2.5.3, Stufe A). | mittel  | Sichtbaren Text in den Namen aufnehmen, z. B. `aria-label="DE – Deutsch"` bzw. sichtbar «Neues Werk».                                      |
| U3  | Eingabefelder haben 15 px Schrift. iOS Safari zoomt beim Antippen in die Seite, die Testpersonen nutzten das Handy.                                                         | mittel  | Schrift der Felder auf 16 px.                                                                                                              |
| U4  | Nach «Als verkauft» gibt es in der Meldung kein «Rückgängig». TP2 fand «Wieder verfügbar» auf der Detailseite nicht (Usability-Test).                                       | mittel  | Knopf «Rückgängig» direkt in der Erfolgsmeldung.                                                                                           |
| S1  | `sicheresZiel()` erkennt `/\boese.example` nicht. SvelteKit verhindert die Weiterleitung selbst, nach dem Login erscheint aber eine Fehlerseite.                            | niedrig | Ziel mit `new URL(ziel, 'http://x')` auflösen und nur gleiche Origin zulassen.                                                             |
| S4  | Beim Foto wird nur der Typ geprüft, den der Browser meldet, nicht der Inhalt. Fotos sieht nur die Besitzerin, als Bild ausgeliefert.                                        | niedrig | Die ersten Bytes prüfen (JPEG `FF D8 FF`, PNG `89 50 4E 47`, WebP `RIFF…WEBP`), zusätzlich `nosniff` (S3).                                 |
| S5  | Über einen Link wie `/?meldung=verkauft&titel=…` lässt sich beliebiger Text in eine grüne Erfolgsmeldung setzen (Content Spoofing, kein XSS).                               | niedrig | Titel nicht aus der URL übernehmen, sondern über die Werk-ID laden.                                                                        |
| B1  | Technik wird auf dem Server nicht gegen die Auswahlliste geprüft, auch 5000 Zeichen werden gespeichert.                                                                     | niedrig | In `validiereWerk` `TECHNIKEN.includes(technik)` prüfen.                                                                                   |
| B2  | Unmögliche Daten wie 30. Februar werden als Verkaufsdatum angenommen (JavaScript macht daraus den 2. März).                                                                 | niedrig | Datum nach dem Einlesen zurückformatieren und mit der Eingabe vergleichen.                                                                 |
| W1  | Ein Foto wird gespeichert, bevor feststeht, ob das Werk existiert. Bei fremder ID oder Fehler bleibt es verwaist in der Datenbank.                                          | niedrig | Foto erst nach erfolgreicher Prüfung speichern bzw. bei Fehler wieder löschen.                                                             |
| U2  | Tippflächen teils unter 44 px (Filter 34 px, Zurück 36 px, Neu und Auswahlfelder 40 px). WCAG 2.2 AA ist erfüllt, die eigene Mockup-Vorgabe nicht.                          | niedrig | Mindesthöhe 44 px.                                                                                                                         |
| U5  | Neue Konten starten leer, Werke ohne Foto zeigen nur einen Buchstaben (TP1 im Usability-Test).                                                                              | niedrig | Beispieldaten mit echten Beispielbildern.                                                                                                  |
| W2  | Die In-Memory-Datenbank vergleicht alles als Text und ist toleranter als MongoDB. Typfehler (ObjectId statt Text) würden die Tests nicht finden.                            | info    | In der CI zusätzlich gegen eine echte MongoDB testen (`mongodb-memory-server`).                                                            |

Bewusst belassen: Die Registrierung meldet, dass eine E-Mail schon ein Konto hat. Das ist üblich und für Nutzerinnen hilfreicher als eine unklare Meldung. Im Dev-Server ist die CSRF-Prüfung aus (Verhalten von SvelteKit), deshalb wird sie gegen den Produktions-Build getestet.

## Bewertung

| Kriterium                  | Gewicht | Punkte | Begründung                                                                                                                            |
| -------------------------- | ------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Funktion und Korrektheit   | 25      | 23     | Alle Abläufe und Rechnungen stimmen, auch alle Grenzwerte bis auf B1 und B2.                                                          |
| Sicherheit                 | 20      | 15     | Zugriffsschutz, Passwörter, Sessions, XSS, CSRF und Injection sauber gelöst. Es fehlen Login-Bremse (S2) und Sicherheits-Header (S3). |
| Barrierefreiheit und UX    | 20      | 16     | axe bis auf eine Regel sauber, Lighthouse 100, alle Testpersonen lösten alle Aufgaben. Abzug für U1, U3 und U4.                       |
| Code-Qualität              | 15      | 14     | Klare Struktur, reine Funktionen, Typprüfung ohne Fehler, Fehler werden sauber abgefangen. Abzug für W1.                              |
| Tests und Automatisierung  | 10      | 9      | 297 Tests, 98 % Abdeckung, sieben Testarten in der CI, Live-Überwachung. Abzug für W2.                                                |
| Performance und Robustheit | 10      | 9      | Lighthouse 98, kein Absturz ohne Datenbank, Smoke-Test live.                                                                          |
| **Total**                  | **100** | **86** |                                                                                                                                       |

Mit den fünf mittleren Befunden (S2, S3, U1, U3, U4) behoben wären etwa **93 Punkte** realistisch.
