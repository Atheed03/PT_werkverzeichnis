# Testbericht Werkverzeichnis

Stand: 21.12.2026 · App: https://werkverzeichnis-atheed.netlify.app

Geprüft wurde in zwei Runden:

1. **Erstprüfung** der Version `99c0ec0` (Stand nach dem Usability-Test, PR #16)
2. **Nachtest** nach dem Beheben der Befunde (PR #18) und dem Umsetzen der Wünsche aus dem Usability-Test (PR #20)

## Zusammenfassung

| Kennzahl                                                   | Vor den Tests | Erstprüfung         | Nachtest                             |
| ---------------------------------------------------------- | ------------- | ------------------- | ------------------------------------ |
| Automatisierte Tests                                       | 58            | 297                 | **355** (167 Vitest, 188 Playwright) |
| Abdeckung Logik und Server (Anweisungen / Zweige)          | 41 % / 48 %   | 98 % / 92 %         | **99 % / 94 %**                      |
| Server-Tests gegen echte MongoDB                           | nein          | nein                | **ja** (in der CI)                   |
| WCAG-2.2-AA-Verstösse (axe, alle Bildschirme, hell/dunkel) | nicht geprüft | 1 Regel             | **0**                                |
| Lighthouse Login (mobil, Produktions-Build)                | nicht geprüft | 98 · 100 · 100 · 91 | **98 · 100 · 100 · 100**             |
| Offene Befunde mittel / niedrig / info                     | –             | 5 / 8 / 1           | **0 / 1 / 3**                        |
| Wünsche aus dem Usability-Test umgesetzt                   | –             | –                   | **7 von 8** (Feed bewusst nicht)     |
| Bewertung                                                  | –             | 86 / 100            | **96 / 100**                         |

Lighthouse-Reihenfolge: Performance · Barrierefreiheit · Best Practices · SEO. `npm audit`: 0 Schwachstellen in beiden Runden.

## Testkonzept

```
                 ┌───────────────┐
                 │ Smoke (live)  │  10   Deploy Preview, nach jedem Deploy, täglich
               ┌─┴───────────────┴─┐
               │ E2E · UI/UX · Pen │ 104   echter Browser (Chrome, iPhone-Grösse)
             ┌─┴───────────────────┴─┐
             │  Blackbox über HTTP   │  74   Äquivalenzklassen und Grenzwerte
           ┌─┴───────────────────────┴─┐
           │  Unit- und Whitebox-Tests │ 167   Vitest, Abdeckung 99 %
           └───────────────────────────┘
```

| Testart     | Frage                                                            | Werkzeug                                                      | Ort                                                    |
| ----------- | ---------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------ |
| Unit        | Rechnet und prüft jede Funktion richtig?                         | Vitest                                                        | `src/**/*.test.js`                                     |
| Whitebox    | Ist jeder Zweig im Server-Code durchlaufen?                      | Vitest + Abdeckung (v8), In-Memory-DB bzw. MongoDB, Attrappen | `src/lib/server/*.test.js`, `src/hooks.server.test.js` |
| Blackbox    | Verhält sich die App laut Spezifikation, ohne Blick in den Code? | Playwright (HTTP)                                             | `tests/blackbox/`                                      |
| End-to-End  | Schaffen Nutzerinnen ihre Aufgaben von Anfang bis Ende?          | Playwright (Chrome, 402 × 874 px)                             | `tests/e2e/`                                           |
| Smoke       | Lebt die ausgelieferte App?                                      | Playwright, nur lesend                                        | `tests/smoke/`                                         |
| UI/UX       | Barrierefrei, mobil bedienbar, hell und dunkel?                  | axe-core, Playwright, Lighthouse, Bildschirm-Review           | `tests/ui/`                                            |
| Penetration | Halten Zugriffsschutz, Sessions und Eingaben Angriffen stand?    | Playwright, curl, `npm audit`, Code-Review                    | `tests/sicherheit/`, `tests/smoke/produktion.spec.js`  |

**Testumgebung:**

- Die Browser-Tests laufen gegen den Dev-Server mit In-Memory-Datenbank, damit keine Testdaten in MongoDB Atlas landen. Jeder Test legt sein eigenes Konto an, die Tests sind deshalb unabhängig.
- Die Server-Tests laufen in der CI ein zweites Mal gegen eine echte MongoDB (Docker-Dienst `mongo:8`). So fallen Unterschiede zwischen In-Memory-Speicher und MongoDB auf.
- Schutzmechanismen, die SvelteKit nur im Produktions-Build einschaltet (CSRF-Prüfung, Content Security Policy), werden gegen den Produktions-Build (`vite preview`) geprüft.
- Der Smoke-Test läuft nach jedem Merge und täglich gegen die Live-App, in Pull Requests gegen die Netlify Deploy Preview des Commits. Ist die Preview mit einem Netlify-Login geschützt, wird dieser Schritt übersprungen; der Produktions-Build wird dann trotzdem in der CI geprüft.

**Ausführen:**

```bash
npm run test:coverage   # Unit + Whitebox mit Abdeckungsbericht (coverage/index.html)
MONGODB_TEST_URI=mongodb://localhost:27017 npm run test   # Server-Tests gegen echte MongoDB
npm run test:e2e        # alle Browser-Tests (startet Dev-Server und Produktions-Build)
BASE_URL=https://werkverzeichnis-atheed.netlify.app npm run test:smoke   # Live-App
```

## 1 Unit-Tests

| Bereich                              | Beispiele                                                                                                 | Tests |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------- | ----- |
| Preis (`preis.test.js`)              | Formel, Rundung, Formatierung CHF/EUR/USD, Versand wird nicht gerundet                                    | 15    |
| Validierung (`validierung.test.js`)  | alle Fehlermeldungen, Technik-Liste, unmögliche Daten, Beschreibung, Versand, USD, Startstatus            | 29    |
| Bild, Darstellung, Sprache           | Verkleinern, Datei-Signatur JPEG/PNG/WebP, Hell/Dunkel, Wörterbücher DE/EN gleich                         | 25    |
| Werke (`werke.test.js`)              | Preis beim Speichern, Filter, Status geplant → verfügbar → reserviert → verkauft, Beispielwerke mit Bild  | 25    |
| Login, Sessions, Login-Bremse        | nur Hash gespeichert, abgelaufene Session, 5 Fehlversuche pro Konto, 100 pro IP, Freigabe nach 15 Minuten | 22    |
| Fotos (`bilder.test.js`)             | Bytes unverändert, 5-MB-Grenze, SVG und getarntes HTML abgelehnt                                          | 8     |
| Cookies, Weiterleitung, Meldungen    | Cookie-Flags, Open-Redirect-Schutz mit `/\`, Tab und Zeilenumbruch, einmalige Meldungen                   | 21    |
| Datenbank (`db.test.js`)             | Dev ohne DB, Fehler «bad auth» nicht zwischengespeichert, Indexe                                          | 5     |
| Server-Hook (`hooks.server.test.js`) | Zugriffsschutz, ungültige Cookies, DB weg → Login statt Fehler 500, Sicherheits-Header                    | 17    |

**Ergebnis:** 167 von 167 bestanden, mit In-Memory-Speicher und mit echter MongoDB.

## 2 Whitebox-Tests

Ziel ist, jeden Zweig im Server-Code mindestens einmal zu durchlaufen. Mit Attrappen lassen sich auch Fehlerfälle erzwingen, z. B. eine falsche Anmeldung bei Atlas wie beim Ausfall am 16.12. oder ein gleichzeitiger Doppel-Eintrag (Fehler 11000).

| Datei                                                                                                     | Anweisungen | Zweige   | Funktionen |
| --------------------------------------------------------------------------------------------------------- | ----------- | -------- | ---------- |
| `server/auth.js`, `bilder.js`, `bremse.js`, `werke.js`, `passwort.js`, `benutzer.js`, `session-cookie.js` | 100 %       | 100 %    | 100 %      |
| `bild.js`, `darstellung.js`, `i18n/index.js`                                                              | 100 %       | 100 %    | 100 %      |
| `hooks.server.js`                                                                                         | 100 %       | 95 %     | 100 %      |
| `validierung.js`                                                                                          | 97 %        | 89 %     | 100 %      |
| `preis.js`                                                                                                | 97 %        | 91 %     | 100 %      |
| `server/meldung.js`, `server/db.js`, `i18n/uebersetze.js`                                                 | 100 %       | 88–92 %  | 100 %      |
| **Gesamt**                                                                                                | **99 %**    | **94 %** | **99 %**   |

Die CI bricht ab, wenn die Abdeckung unter 90 % (Zweige 85 %) fällt. Svelte-Komponenten sind hier nicht eingerechnet, sie werden durch die E2E- und UI-Tests abgedeckt.

**Code-Review:** Jede Abfrage filtert nach `userId`, keine `{@html}`-Ausgaben, Fehler werden geloggt, ohne Details an den Browser zu geben. In der Erstprüfung fielen die Befunde W1 und W2 auf, beide sind behoben.

## 3 Blackbox-Tests

Grundlage sind nur die Regeln aus Oberfläche und Dokumentation (Pflichtfelder, erlaubte Bereiche, erlaubte Status-Wechsel). Die Testfälle stammen aus Äquivalenzklassen (gültig/ungültig) und Grenzwerten (knapp darunter, genau auf, knapp darüber). Sie werden über HTTP an die Formular-Aktionen geschickt, wie es der Browser tut.

| Formular                  | Testfälle | Beispiele für Grenzwerte                                                                                                                                                                                           |
| ------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Werk erfassen             | 41        | Titel 80/81 Zeichen; Breite 0, 0.1, 1000, 1000.1; Jahr 1899/1900; Faktor 2.9/3/15/15.1; Material −1/0/100 000/100 001; Versand −1/0/10 000/10 000.01; Beschreibung 1000/1001 Zeichen; Technik ausserhalb der Liste |
| Verkaufsdatum             | 7         | heute, morgen, `16.12.2026`, Monat 13, 30. Februar                                                                                                                                                                 |
| Status-Wechsel            | 6         | geplant → verkauft (nicht erlaubt), geplant → fertig, verfügbar → reserviert, verkauft → reserviert (nicht erlaubt)                                                                                                |
| Registrieren und Anmelden | 12        | Name 60/61; Passwort 7/8/200/201; E-Mail ohne Domain; gleiche E-Mail in Grossbuchstaben                                                                                                                            |
| Einstellungen             | 8         | Faktor 2.9/3/15/15.1; Währung USD (erlaubt) und GBP (nicht); Rundung 7                                                                                                                                             |

**Ergebnis:** 74 von 74 bestanden. In der Erstprüfung schlugen zwei Fälle fehl (B1, B2), beide sind behoben.

## 4 End-to-End-Tests

Komplette Abläufe in Chrome mit Handy-Bildschirm (402 × 874 px, wie das Figma-Mockup), auf Deutsch (de-CH).

| Nr.  | Ablauf                                                                                   | Ergebnis |
| ---- | ---------------------------------------------------------------------------------------- | -------- |
| E1   | Registrieren → leeres Verzeichnis → fünf Beispielwerke mit Bildern laden                 | ✓        |
| E2   | Geschützte Seite als Gast → Login → zurück zur gewünschten Seite                         | ✓        |
| A1   | Neues Werk «Abendrot» 50 × 70 cm, Rahmen CHF 80 → CHF 980                                | ✓        |
| A2   | «Stille Stunde» als verkauft markieren → Meldung → wieder verfügbar                      | ✓        |
| A2b  | Verkauf direkt in der Meldung rückgängig machen                                          | ✓        |
| A3   | Schnellrechner 40 × 40 cm + CHF 50 → CHF 650, Faktor 10 → CHF 850                        | ✓        |
| A4   | Filter «Verfügbar» zeigt nur 3 Werke                                                     | ✓        |
| E3   | Werk bearbeiten → Preis neu berechnet (CHF 680)                                          | ✓        |
| E4   | Werk löschen, zuerst abbrechen, dann bestätigen                                          | ✓        |
| E5   | Foto hochladen → im Browser verkleinert und in JPEG umgewandelt → angezeigt              | ✓        |
| E6   | Leeres Formular → Felder als fehlerhaft markiert                                         | ✓        |
| E7   | Dunkelmodus wählen → bleibt nach Neuladen                                                | ✓        |
| E8   | Englisch wählen → Oberfläche englisch, `lang="en"`                                       | ✓        |
| E9   | Abmelden → Seiten nicht mehr erreichbar                                                  | ✓        |
| TP2a | Beschreibung mit Zeilenumbruch erfassen → auf der Detailseite sichtbar                   | ✓        |
| TP2b | Reservieren → verkaufen → rückgängig zurück zu «reserviert» → Reservierung aufheben      | ✓        |
| TP2c | Im Rechner mit Versand rechnen → als geplantes Werk speichern → «Als fertig» → verfügbar | ✓        |
| TP1  | Währung USD in den Einstellungen → Rechner rechnet in USD                                | ✓        |

A1–A4 sind die Aufgaben aus dem Usability-Test vom 16.12., TP1/TP2 die Wünsche der Testpersonen. Alle laufen bei jeder Änderung automatisch mit.

## 5 Smoke-Tests

Kurze Prüfung, ob die ausgelieferte App grundsätzlich funktioniert. Die Tests sind nur lesend (kein Konto, keine Daten) und laufen deshalb gefahrlos gegen ausgelieferte Versionen ([`smoke-live.yml`](../../.github/workflows/smoke-live.yml)).

| Nr. | Prüfung                                                                              |
| --- | ------------------------------------------------------------------------------------ |
| S01 | Login lädt in unter 3 s (live 6 s), ohne Konsolenfehler und ohne fehlende Dateien    |
| S02 | Registrieren lädt                                                                    |
| S03 | Geschützte Seiten leiten Gäste zum Login um                                          |
| S04 | Sprachwechsel auf der Login-Seite                                                    |
| S05 | Live: Datenbank antwortet. Lokal ohne Datenbank: verständliche Meldung statt Absturz |

S05 hätte den Ausfall vom 16.12. (falsches Datenbank-Passwort in Netlify) sofort gemeldet. Ergebnis live am 21.12.2026: 10 von 10 bestanden, die Datenbank ist verbunden.

## 6 UI/UX-Tests

| Nr.  | Prüfung                                                                                                | Erstprüfung  | Nachtest |
| ---- | ------------------------------------------------------------------------------------------------------ | ------------ | -------- |
| U01  | axe-core, WCAG 2.2 AA, 14 Bildschirme (inkl. Dialog und Fehlermeldungen) × hell/dunkel × Handy/Desktop | 1 Regel (U1) | ✓        |
| U02  | Kein seitliches Scrollen                                                                               | ✓            | ✓        |
| U03  | Tippflächen mindestens 24 × 24 px (WCAG 2.5.8)                                                         | ✓            | ✓        |
| U03b | Tippflächen mindestens 44 × 44 px (Apple, eigenes Mockup)                                              | ✗ (U2)       | ✓        |
| U04  | Eingabefelder mit mindestens 16 px Schrift, kein Auto-Zoom auf dem iPhone                              | ✗ (U3)       | ✓        |
| U05  | Alles per Tastatur erreichbar, Fokus sichtbar                                                          | ✓            | ✓        |
| U06  | Untere Navigation verdeckt kein Werk                                                                   | ✓            | ✓        |
| U07  | Sichtbarer Text ist Teil des Namens für Screenreader (WCAG 2.5.3)                                      | ✗ (U1)       | ✓        |

Kontraste sind in beiden Modi ausreichend (axe-Regel `color-contrast`), auch für die neuen Status «reserviert» und «geplant».

**Lighthouse** (Login, Produktions-Build, mobil mit simuliertem 4G): Performance 98, Barrierefreiheit 100, Best Practices 100, SEO 100. Erste Anzeige nach 2.0 s, keine Layout-Verschiebung, keine Probleme mit der Content Security Policy.

**Bildschirm-Review** nach Nielsens Heuristiken (Nachtest, alle Bildschirme hell und dunkel):

![Alle Bildschirme hell](bildschirme-hell.jpg)
![Alle Bildschirme dunkel](bildschirme-dunkel.jpg)

Stärken: Status jederzeit sichtbar (Zähler, Badges, Bestätigungen), Sprache der Nutzerinnen (CHF, Masse in cm, Schweizer Schreibweise), Fehler werden verhindert (Bestätigungsdialoge, Live-Berechnung) und klar erklärt (Meldung direkt unter dem Feld). Die Schwächen aus der Erstprüfung (U4, U5) sind behoben: «Rückgängig» steht jetzt direkt in der Meldung, die Beispielwerke haben Bilder.

## 7 Penetrationstest

Vorgehen nach OWASP Top 10 (2021): automatisierte Angriffe mit Playwright und curl, Code-Review, `npm audit`, Suche nach Geheimnissen in der Git-Historie und im Browser-Code.

| Nr. | Angriff                                                                                   | Erstprüfung     | Nachtest                         |
| --- | ----------------------------------------------------------------------------------------- | --------------- | -------------------------------- |
| P01 | Als Gast geschützte Seiten, Fotos und Aktionen aufrufen                                   | ✓ abgewiesen    | ✓                                |
| P02 | IDOR: fremdes Werk lesen, bearbeiten, verkaufen, reservieren, löschen; fremdes Foto laden | ✓ alle 404      | ✓                                |
| P03 | Mass Assignment: `userId`, `status`, `preis`, `_id` im Formular mitschicken               | ✓ ignoriert     | ✓                                |
| P04 | CSRF: Formular von fremder Seite, Origin `null`, ohne Origin                              | ✓ 403           | ✓                                |
| P05 | Gespeichertes XSS über Titel, Beschreibung und Link-Parameter                             | ✓ nur Text      | ✓                                |
| P06 | Code über Cookies in `<html>` einschleusen                                                | ✓               | ✓                                |
| P07 | NoSQL-Injection (`{"$ne":null}`, `email[$ne]`) im Login und in IDs                        | ✓ wirkungslos   | ✓                                |
| P08 | Session-Cookie untersuchen                                                                | ✓ HttpOnly, Lax | ✓                                |
| P09 | Altes Token nach dem Abmelden wiederverwenden                                             | ✓               | ✓                                |
| P10 | Gefälschtes Token                                                                         | ✓               | ✓                                |
| P11 | Herausfinden, ob eine E-Mail existiert (Meldung, Antwortzeit)                             | ✓               | ✓                                |
| P12 | Brute Force: viele Fehlversuche hintereinander                                            | ✗ keine Bremse  | ✓ ab dem 6. Versuch 429          |
| P13 | Open Redirect über `?ziel=https://…`, `//…`, `javascript:`                                | ✓               | ✓                                |
| P14 | Open Redirect über `?ziel=/\boese.example`, mit und ohne JavaScript                       | ~ Fehlerseite   | ✓ Übersicht                      |
| P15 | Sicherheits-Header und Content Security Policy                                            | ✗ fehlen        | ✓ inkl. `frame-ancestors 'none'` |
| P16 | Fehlerseiten auf technische Details untersuchen                                           | ✓               | ✓                                |
| P17 | SVG mit Script hochladen                                                                  | ✓ abgelehnt     | ✓                                |
| P18 | HTML-Datei als `image/jpeg` getarnt hochladen                                             | ✗ angenommen    | ✓ abgelehnt                      |
| P19 | Geheimnisse im Browser-Code                                                               | ✓ keine         | ✓                                |
| P20 | HTTPS und HSTS (live)                                                                     | ✓               | ✓                                |
| P21 | Eigener Text in der Erfolgsmeldung über einen Link                                        | ✗ möglich       | ✓ nicht mehr möglich             |

## Befunde der Erstprüfung und ihre Behebung

| ID  | Befund                                                                      | Schwere | Behebung (PR #18)                                                                                        |
| --- | --------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| S2  | Keine Begrenzung von Login-Versuchen                                        | mittel  | Login-Bremse: 5 Fehlversuche pro Konto, 100 pro IP, 15 Minuten Sperre, TTL-Index in MongoDB              |
| S3  | Keine Sicherheits-Header                                                    | mittel  | Content Security Policy mit Nonce, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` |
| U1  | «DE/EN» und «Neu» heissen für Screenreader anders als sichtbar (WCAG 2.5.3) | mittel  | sichtbarer Text ist Teil des Namens                                                                      |
| U3  | Felder mit 15 px Schrift, iOS zoomt beim Antippen                           | mittel  | 16 px                                                                                                    |
| U4  | Kein «Rückgängig» nach dem Verkauf (TP2)                                    | mittel  | Knopf «Rückgängig» in der Meldung, stellt den Status davor wieder her                                    |
| S1  | `/\boese.example` wurde nicht als fremde Seite erkannt                      | niedrig | Ziel wird wie im Browser aufgelöst                                                                       |
| S4  | Foto-Inhalt nicht geprüft                                                   | niedrig | Datei-Signatur JPEG/PNG/WebP wird geprüft                                                                |
| S5  | Eigener Text in Erfolgsmeldungen über Links                                 | niedrig | einmalige Meldungen über ein Cookie statt über die URL                                                   |
| B1  | Technik nicht gegen die Liste geprüft                                       | niedrig | Prüfung im Server                                                                                        |
| B2  | 30. Februar als Verkaufsdatum angenommen                                    | niedrig | Datum wird zurückgerechnet und verglichen                                                                |
| W1  | Verwaiste Fotos bei Fehlern                                                 | niedrig | Werk wird zuerst geprüft, Foto bei Fehler wieder gelöscht                                                |
| U2  | Tippflächen teils unter 44 px                                               | niedrig | alle Knöpfe, Filter und Auswahlfelder 44 px                                                              |
| U5  | Beispielwerke ohne Bilder (TP1)                                             | niedrig | eigens gemalte Beispielbilder, im Server-Code eingebettet                                                |
| W2  | In-Memory-Speicher toleranter als MongoDB                                   | info    | Server-Tests in der CI zusätzlich gegen echte MongoDB                                                    |

Jeder Befund hat jetzt einen Regressionstest. Zusätzlich: Meta-Beschreibung (Lighthouse SEO 91 → 100), Bilder in Karten für Screenreader als Dekoration markiert (der Titel steht direkt daneben).

## Wünsche aus dem Usability-Test (PR #20)

| Wunsch                                          | Von | Umsetzung                                                                                                                                                                      | Test                |
| ----------------------------------------------- | --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| Verkauf rückgängig machen                       | TP2 | «Rückgängig» direkt in der Meldung (siehe U4)                                                                                                                                  | A2b, TP2b           |
| Beispielwerke ohne Bilder verwirren             | TP1 | fünf Beispielwerke mit gemalten Bildern bzw. Skizze                                                                                                                            | E1, Unit            |
| Beschreibung / Geschichte zum Werk              | TP2 | Feld «Beschreibung» (bis 1000 Zeichen, Zeilenumbrüche bleiben), auf der Detailseite                                                                                            | TP2a, W38/W39       |
| Status «reserviert» bzw. «zur Auswahl gestellt» | TP2 | Status «Reserviert» mit eigenem Filter, «Reservieren» und «Reservierung aufheben»                                                                                              | TP2b, T04/T06       |
| Geplante Werke und Auftragsarbeiten speichern   | TP2 | Status «Geplant»: im Formular wählbar oder direkt aus dem Rechner, später «Als fertig»                                                                                         | TP2c, T01–T03       |
| Währung Dollar                                  | TP1 | USD in den Einstellungen                                                                                                                                                       | TP1, E08            |
| Versandkosten                                   | TP1 | Feld «Versand» im Rechner und pro Werk, «Preis mit Versand» (nicht gerundet)                                                                                                   | TP2c, Unit, W34–W37 |
| Feed wie Instagram                              | TP2 | **nicht umgesetzt:** Das Werkverzeichnis ist bewusst privat. Ein öffentlicher Feed wäre ein eigenes Produkt mit Moderation, Datenschutz und Freigaben. Ausblick in der README. | –                   |

## Offene Punkte

| ID  | Punkt                                                                                                                                                                                                                    | Schwere | Einschätzung                                                                                                                                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | Die Login-Bremse zählt nicht atomar: zwei gleichzeitige Fehlversuche können als einer zählen.                                                                                                                            | niedrig | Für eine Bremse ausreichend; atomar wäre `$inc` mit Upsert.                                                                                                                                                                                 |
| R2  | Die Registrierung meldet, dass eine E-Mail schon ein Konto hat.                                                                                                                                                          | info    | Bewusst so: hilfreicher als eine unklare Meldung, und üblich.                                                                                                                                                                               |
| R3  | Seiten mit Anmeldung sind nicht mit Lighthouse gemessen (dafür bräuchte der Test eine Datenbank).                                                                                                                        | info    | axe und Playwright prüfen diese Seiten; Messung live wäre möglich.                                                                                                                                                                          |
| R4  | Der Usability-Test hatte zwei Testpersonen.                                                                                                                                                                              | info    | Für einen Prototyp üblich; die Wünsche sind umgesetzt und getestet.                                                                                                                                                                         |
| R5  | Netlify fügt auf Free-Projekten ein Inline-Skript für das Badge «Powered by Netlify» ein. Die Content Security Policy blockiert es, das Badge erscheint deshalb nicht; im Browser steht eine CSP-Meldung in der Konsole. | info    | Bewusst so: `'unsafe-inline'` würde den Schutz vor eingeschleusten Skripten aufheben. Laut Netlify-Dokumentation ist sonst nichts betroffen. Der Smoke-Test akzeptiert nur genau diese Blockade und prüft, dass die eigenen Skripte laufen. |

## Bewertung

| Kriterium                  | Gewicht | Erstprüfung | Nachtest | Begründung Nachtest                                                                                                |
| -------------------------- | ------- | ----------- | -------- | ------------------------------------------------------------------------------------------------------------------ |
| Funktion und Korrektheit   | 25      | 23          | **25**   | Alle Abläufe, Rechnungen, Grenzwerte und Status-Wechsel stimmen.                                                   |
| Sicherheit                 | 20      | 15          | **19**   | Login-Bremse, CSP und Header ergänzt, alle Angriffe abgewehrt. Abzug: R1.                                          |
| Barrierefreiheit und UX    | 20      | 16          | **19**   | Keine WCAG-Verstösse, Lighthouse 100, Wünsche der Testpersonen umgesetzt. Abzug: R4, nur zwei Testpersonen.        |
| Code-Qualität              | 15      | 14          | **14**   | Klare Struktur, Typprüfung ohne Fehler, jede Funktion getestet. Abzug: Detailseite ist durch die Status gewachsen. |
| Tests und Automatisierung  | 10      | 9           | **10**   | 355 Tests, 99 % Abdeckung, echte MongoDB in der CI, Smoke-Test gegen Deploy Preview und live.                      |
| Performance und Robustheit | 10      | 9           | **9**    | Lighthouse 98, kein Absturz ohne Datenbank. Abzug: R3.                                                             |
| **Total**                  | **100** | **86**      | **96**   |                                                                                                                    |
