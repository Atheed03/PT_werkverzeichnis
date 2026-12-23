# KI-Einsatz – Arbeitsprotokoll

Laufende Notizen als Grundlage für Kapitel 6 «KI-Deklaration» der README.

## Eingesetzte Tools

| Tool                                                 | Modell          | Wofür                                                                       |
| ---------------------------------------------------- | --------------- | --------------------------------------------------------------------------- |
| Claude (claude.ai, Agent mit Shell und Dateizugriff) | Claude Opus 5.5 | Projektstart, Code, Tests, Prüfung im Browser (Playwright)                  |
| Claude (claude.ai, Chat)                             | Claude Opus 5.5 | Woche 9/10: Personas, Skizzen-Vorlage, Anleitungen für Figma, Dokumentation |

Figma: Mockup von Hand gebaut, ohne KI-Funktionen von Figma.

## Arbeitsweise

- Der Agent bekommt den Kontext über `AGENTS.md` (Stack, Struktur, Preisformel, Arbeitsregeln).
- Arbeitspakete: Grundgerüst → Preislogik mit Tests → Datenzugriff → Hauptworkflow → Zusatzworkflows.
- Nach jedem Paket: `npm run check`, `npm run test`, `npm run build`, danach Commit.
- Ich prüfe jeden Stand selbst im Browser auf dem Handy und gebe Feedback zurück.

## Protokoll

### 25.11.2026 – Grundgerüst und Hauptworkflow

**Auftrag an den Agent:** Prototyp nach dem Figma-Mockup (8 Screens) mit SvelteKit 3, MongoDB und Netlify umsetzen, Hauptworkflow zuerst.

**Was der Agent gemacht hat:**

- Projekt mit `npx sv create` erstellt (Vorlage minimal, JSDoc, Vitest, Netlify-Adapter).
- `AGENTS.md` angelegt.
- Preisformel als reine Funktionen in `src/lib/preis.js`, Validierung in `src/lib/validierung.js`, beides mit Vitest-Tests (28 Tests). Die Beispiele aus dem Mockup (CHF 1'150 und CHF 735) sind als Testfälle drin.
- Datenzugriff in `src/lib/server/werke.js` mit dem MongoDB-Treiber.
- Seiten: Übersicht mit Filter und Leerzustand, Werk erfassen in zwei Schritten, Werkdetail, Verkauf mit Dialog, Bearbeiten, Löschen, Schnellrechner, Einstellungen.

**Wie geprüft:**

- `npm run check` (0 Fehler), `npm run test` (28/28), `npm run build` (ok).
- Der Agent hat den ganzen Ablauf mit Playwright im Browser (402 × 874) durchgeklickt und Screenshots gemacht.

**Was nicht funktioniert hat:**

- In der Arbeitsumgebung des Agents war keine MongoDB erreichbar (kein Docker, Download blockiert). Lösung: Ohne `MONGODB_URI` läuft im Dev-Modus ein einfacher In-Memory-Speicher (`src/lib/server/memory-db.js`). In Produktion bricht die App ab, wenn die Variable fehlt, damit nicht unbemerkt ohne Datenbank gearbeitet wird.
- Beim ersten Browsertest stürzte das Formular ab («each_key_duplicate»). Ursache: Der In-Memory-Speicher hat Datensätze mit `structuredClone` kopiert, dadurch gingen die ObjectIds verloren und alle Werke hatten dieselbe ID. Der Agent hat den Fehler über das Server-Log gefunden und auf flache Kopien umgestellt.
- Der Test hat zuerst geklickt, bevor die Seite fertig geladen war, und der Klick hatte keine Wirkung. Das war ein Problem im Testskript, nicht in der App.

**Bewusst nicht mit KI / offen:**

- Gestaltung folgt dem eigenen Figma-Mockup.
- Foto-Upload noch nicht umgesetzt (Platzhalter im Formular).

### 07.12.2026 – Projektorganisation (Issue #1, PR #8)

**Auftrag an den Agent:** Projektorganisation für die Erweiterungen aufsetzen: Issues pro Feature, CI, PR-Vorlage, KI-Workflow in VS Code.

**Was der Agent gemacht hat:**

- Labels (`feature`, `organisation`, `dokumentation`, `evaluation`), Meilenstein «Finale Abgabe» und Issues #1–#7 angelegt.
- `.github/workflows/ci.yml` (Check, Tests, Build), `.github/pull_request_template.md`.
- `.github/copilot-instructions.md`, Prompt-Dateien in `.github/prompts/`, `.vscode/mcp.json` (Svelte-MCP, MongoDB-MCP nur lesend).

**Wie geprüft:** CI-Lauf im PR #8 grün, danach gemergt.

**Was nicht funktioniert hat:** Das GitHub-MCP-Werkzeug durfte keine Issues anlegen und keine PRs mergen (403). Der Agent ist auf die GitHub-REST-API über `gh api` ausgewichen.

### 07.12.2026 – Login (Issue #2)

**Auftrag an den Agent:** Eigenes Werkverzeichnis pro Person mit Registrieren, Anmelden, Abmelden.

**Was der Agent gemacht hat:**

- Passwort-Hashing mit `scrypt` aus `node:crypto` (keine zusätzliche Bibliothek), zufälliges Salt, Vergleich in konstanter Zeit (`src/lib/server/passwort.js`).
- Sessions in MongoDB, in der Datenbank steht nur der SHA-256-Hash des Tokens. Abgelaufene Sessions löscht MongoDB über einen TTL-Index (`src/lib/server/auth.js`, `db.js`).
- Cookie `httpOnly`, `secure` (Produktion), `SameSite=Lax`.
- `src/hooks.server.js` leitet nicht angemeldete Personen auf `/login` um und merkt sich die Zielseite. Weiterleitungen nur auf interne Pfade.
- Alle Datenbankabfragen filtern nach `userId` (`src/lib/server/werke.js`).
- Bei unbekannter E-Mail wird trotzdem ein Hash geprüft, damit man an der Antwortzeit nicht erkennt, ob ein Konto existiert.
- «Beispieldaten laden» im Leerzustand, für Tests und den Usability-Test.

**Wie geprüft:**

- 9 neue Unit-Tests (Hashing, Token, Validierung), total 37.
- Playwright-Durchlauf mit zwei Konten: Konto B sieht die Werke von A nicht und bekommt beim direkten Aufruf der URL eine 404-Seite. Doppelte E-Mail, falsches Passwort und Weiterleitung nach dem Login geprüft.

**Offen:** Werke, die vor dem Login-Feature ohne `userId` gespeichert wurden, sind nach dem Update nicht mehr sichtbar (Testdaten aus Übung 11). Kein Passwort-Reset per E-Mail (bewusst weggelassen, kein Mailversand im Prototyp).

### 07.12.2026 – Foto-Upload (Issue #3)

**Auftrag an den Agent:** Foto pro Werk hochladen, ersetzen und entfernen, nur für die Besitzerin sichtbar.

**Was der Agent gemacht hat:**

- `src/lib/bild.js`: Zielgrösse fürs Verkleinern und Prüfung von Format und Grösse (mit Tests).
- `src/lib/components/FotoAuswahl.svelte`: Auswahl über Kamera oder Galerie, Vorschau, Ändern/Entfernen. Das Foto wird im Browser auf max. 1600 px verkleinert, bevor es hochgeladen wird.
- `src/lib/server/bilder.js`: Speichern in MongoDB (Collection `bilder`), Laden nur mit passender `userId`.
- `src/routes/bilder/[id]/+server.js`: liefert das Bild aus, mit langem Browser-Cache (neues Foto = neue ID).
- Altes Foto wird beim Ersetzen, Entfernen und beim Löschen des Werks mitgelöscht.

**Wie geprüft:**

- 7 neue Unit-Tests (total 44).
- Playwright: 3000 × 4000 px JPEG (1.36 MB) wird auf 1200 × 1600 px (0.24 MB) verkleinert. Ersetzen durch PNG, altes Bild danach 404. Fremdes Konto bekommt 404, nicht angemeldet wird auf Login umgeleitet. Textdatei wird mit Meldung abgelehnt.

**Was nicht funktioniert hat:** Beim ersten Test wurde das Foto nicht verkleinert. Ursache: Nach dem ersten `await` ist `event.currentTarget` im Browser `null`, die verkleinerte Datei konnte nicht ins Feld geschrieben werden, und der Code ist still auf das Original zurückgefallen. Der Agent hat das an der unveränderten Dateigrösse im Test erkannt und die Referenz aufs Eingabefeld vor dem `await` gespeichert.

**Bewusste Entscheidung:** Fotos in MongoDB statt in einem separaten Speicher (z. B. Netlify Blobs), damit lokal und online dieselbe Lösung läuft. Für einen Prototyp mit wenigen Hundert Fotos reicht das Gratis-Kontingent von Atlas (512 MB).

### 07.12.2026 – Dunkelmodus (Issue #4)

**Auftrag an den Agent:** Hell, Dunkel und System in den Einstellungen, ohne Aufflackern beim Laden.

**Was der Agent gemacht hat:**

- Alle Farben in `src/app.css` mit der CSS-Funktion `light-dark()` definiert. Jede Farbe steht nur einmal, der Browser wählt anhand von `color-scheme`. Fest codierte Farben in Komponenten durch Variablen ersetzt.
- Auswahl wird pro Gerät als Cookie gespeichert (`src/lib/darstellung.js`). `src/hooks.server.js` setzt `data-design` schon auf dem Server ins HTML, darum flackert die Seite nicht.
- Neue Komponente `Auswahlgruppe.svelte` (Segment-Schalter aus Radio-Buttons, mit Tastatur bedienbar).
- Im Dunkelmodus sind Buttons hellblau mit dunkler Schrift, damit der Kontrast reicht.

**Wie geprüft:** 2 neue Tests (46 total). Playwright: Umschalten, Neuladen (Einstellung bleibt), «System» mit hellem und dunklem Betriebssystem, Screenshots von Einstellungen, Übersicht, Formular mit Fehlern, Rechner und Dialog.

### 07.12.2026 – Sprache Deutsch/Englisch (Issue #5)

**Auftrag an den Agent:** Ganze App auf Deutsch und Englisch, umschaltbar.

**Was der Agent gemacht hat:**

- Eigene kleine Lösung statt Bibliothek: Wörterbücher `src/lib/i18n/de.js` und `en.js` (je 170 Texte), Funktion `t()` mit Platzhaltern (`src/lib/i18n/index.js`).
- Validierung und Server geben nur noch Schlüssel zurück (z. B. `f.breite_zahl`), übersetzt wird in der Oberfläche.
- Sprache wird per Cookie gespeichert. Ohne Cookie entscheidet die Browsersprache. Das `lang`-Attribut im HTML wird passend gesetzt (wichtig für Screenreader).
- Umschalter in den Einstellungen und auf der Login-Seite (DE | EN).
- Beträge im Englischen mit Komma (CHF 1,150), Datum im jeweiligen Format, Techniken übersetzt (in der Datenbank bleiben sie deutsch).

**Wie geprüft:**

- 12 neue Tests (58 total), u. a.: beide Wörterbücher haben dieselben Schlüssel und dieselben Platzhalter, alle Techniken sind übersetzt.
- Alle bisherigen Playwright-Tests auf Deutsch laufen weiter. Neuer englischer Durchlauf mit Screenshots (Login mit Fehlern, Übersicht, Detail, Formular mit Fehlern, Preis, Einstellungen) und Zurückschalten auf Deutsch.

**Was nicht funktioniert hat:** Nach der Umstellung schlugen die Tests fehl, weil der Test-Browser Englisch als Sprache meldet und die App darum auf Englisch startete. Das war richtiges Verhalten, die Tests setzen jetzt `de-CH` fest.

### 21.12.2026 – Tests auf allen Ebenen und Review (Issue #15)

**Auftrag an den Agent:** Blackbox-, Whitebox-, Unit-, End-to-End-, Smoke-, UI/UX- und Penetrationstests durchführen, eine Review schreiben und die App mit 1–100 Punkten bewerten.

**Was der Agent gemacht hat:**

- 76 neue Vitest-Tests für Server-Code und Hook (In-Memory-DB, Attrappe für den MongoDB-Treiber). Abdeckung von 41 % auf 98 %.
- Playwright eingerichtet (Chrome, 402 × 874 px, de-CH) mit fünf Projekten: E2E (u. a. Aufgaben A1–A4 aus dem Usability-Test), Blackbox (59 Grenzwert-Fälle), Sicherheit (OWASP Top 10), UI/UX (axe-core hell/dunkel, Tippflächen, Tastatur) und Smoke (Produktions-Build und Live-App).
- CI um Abdeckung und Browser-Tests erweitert, neuer Workflow für den Live-Smoke-Test.
- Lighthouse, `npm audit`, Suche nach Geheimnissen in Git-Historie und Browser-Code.
- Testbericht mit 14 Befunden und Bewertung (86/100) in `docs/tests/testbericht.md`.
- Neue Dev-Abhängigkeiten, nur für Tests: `@playwright/test`, `@axe-core/playwright`, `@vitest/coverage-v8`.

**Wie geprüft:** Alle Tests zweimal komplett laufen lassen, einmal wie in der CI mit frisch gestarteten Servern: 134 Vitest- und 163 Playwright-Tests grün. Jeder Befund wurde von Hand nachgestellt (curl bzw. Browser), bevor er in den Bericht kam.

**Was nicht funktioniert hat:**

- Der erste CSRF-Test meldete eine Lücke. Ursache: SvelteKit schaltet die Prüfung im Dev-Server ab. Gegen den Produktions-Build gibt es korrekt 403. Der Test läuft jetzt gegen den Produktions-Build.
- Der Open-Redirect-Verdacht (`/\boese.example`) liess sich im Browser nicht ausnutzen, weil SvelteKit externe Weiterleitungen selbst blockiert. Er wurde von «mittel» auf «niedrig» herabgestuft.

### 21.12.2026 – Befunde aus dem Testbericht behoben (Issue #17)

**Auftrag an den Agent:** Alle Befunde aus dem Testbericht beheben, damit die App die maximale Punktzahl erreicht.

**Was der Agent gemacht hat:**

- Sicherheit: Login-Bremse (5 Fehlversuche pro Konto, 100 pro IP, 15 Minuten), Content Security Policy und Sicherheits-Header, Prüfung der Foto-Signatur, Weiterleitung wie im Browser aufgelöst, Erfolgsmeldungen per Cookie statt über die URL.
- Validierung und Code: Technik nur aus der Liste, unmögliche Daten abgelehnt, keine verwaisten Fotos.
- Barrierefreiheit: sichtbarer Text im zugänglichen Namen, Tippflächen 44 px, Felder 16 px, Meta-Beschreibung.
- «Rückgängig» in der Meldung nach dem Verkauf, Beispielwerke mit eigens gemalten Bildern (mit Python erzeugt, keine fremden Bildrechte).
- CI: Server-Tests zusätzlich gegen eine echte MongoDB; Smoke-Test im Pull Request gegen die Deploy Preview des Commits.

**Wie geprüft:** Alle `test.fail`-Markierungen entfernt, jeder Befund hat einen Regressionstest. Lighthouse erneut: 98 / 100 / 100 / 100.

**Was nicht funktioniert hat:** Der Live-Smoke-Test im Pull Request prüfte zuerst die Produktion statt die neue Version und schlug deshalb bei den neuen Sicherheits-Headern fehl. Er wartet jetzt auf die Deploy Preview des Commits und testet diese.

### 21.12.2026 – Wünsche aus dem Usability-Test (Issue #19)

**Auftrag an den Agent:** Aus dem Feedback übernehmen, was sinnvoll ist. Atheed hat gewählt: Beschreibung, Status «reserviert», USD, geplante Werke und Versand.

**Was der Agent gemacht hat:**

- Status-Ablauf geplant → verfügbar → reserviert → verkauft mit Prüfung der erlaubten Wechsel im Server, eigene Filter und Farben (hell und dunkel).
- Felder Beschreibung und Versand, «Preis mit Versand» im Rechner und auf der Detailseite, Währung USD.
- Rechner: «Als geplantes Werk speichern»; Formular: Auswahl «Fertig» oder «Geplant / Auftrag».
- Fünftes Beispielwerk (geplanter Auftrag mit Skizze).
- Den Instagram-Feed nicht umgesetzt und in der README begründet.

**Wie geprüft:** Neue Unit-Tests (Preis mit Versand, Validierung, Status), Blackbox-Tests für Grenzwerte und Status-Wechsel, vier neue E2E-Abläufe, axe-Prüfung der neuen Bildschirme. Insgesamt 355 Tests grün. Screenshots hell und dunkel angeschaut; eine Beschriftung («Als fertig markieren») war zu lang für den Knopf und wurde gekürzt.

### 23.12.2026 – Projektdokumentation nach Bewertungsraster (Issues #6, #7)

**Auftrag an den Agent:** Die README so vervollständigen, dass sie das Bewertungsraster «PT Projekt – Anforderungen und Bewertung» vollständig abdeckt.

**Was der Agent gemacht hat:**

- Kapitel 1–3.4 aus meinen Unterlagen von Woche 9 und 10 geschrieben (Personas, Crazy-8s-Varianten, Entscheid, User Journey Map, Mockup-Beschreibung), dazu Informationsarchitektur und Screenshots der fertigen App.
- Kapitel 3.5 aus dem Usability-Protokoll übertragen; Protokoll anonymisiert und ohne Passwörter unter `docs/usability/` abgelegt, Issue Map als Bild nachgezeichnet. Schweregrad und Priorität als Vorschlag eingetragen.
- Kapitel 6 (KI-Deklaration) als Entwurf, Kapitel 7 mit Quellen und Lizenzen aller Bibliotheken.
- Favicon (bisher Svelte-Logo aus der Vorlage) durch ein eigenes Icon ersetzt; Skripte für die Beispielbilder ins Repository gelegt.

**Wie geprüft:** Alle Links, Bilder und Anker der README automatisch geprüft; Mermaid-Diagramme im Browser gerendert; Lizenzen aus den Paketen gelesen.

**Offen, nur durch mich:** Fotos der Crazy 8s und der Skizze, Kommentare der Mitstudierenden, Figma-Link und Screens, Netlify-Permalink der getesteten Version, Zeiten/SEQ und Antworten zu F2/F6, Schweregrade bestätigen, Reflexion 6.3 in eigenen Worten, Video.

### 23.12.2026 – Ergebnisse F2/F6, Test mit einer Malerin, Hinweis beim Künstlerfaktor (Issue #24)

**Auftrag an den Agent:** Meine Angaben zum Usability-Test (Gerät TP2, Antworten zu F2 und F6) und den freien Test meiner Schwester (Malerin) dokumentieren. Danach einen kurzen, sauberen Hinweis beim Künstlerfaktor einbauen, weil ihn niemand richtig verstanden hat.

**Was der Agent gemacht hat:**

- F2, F6 und TP3 in Protokoll, README 3.5, Issue Map und Testbericht eingetragen, dazu die Einschränkungen (frei ausprobiert, Familie). Neue Issues I9 (Faktor) und I10 (Portfolio, nicht umgesetzt).
- Hinweis unter dem Faktor-Regler auf Deutsch und Englisch, per `aria-describedby` mit dem Regler verknüpft. Den Gedanken «Schritt für Schritt erhöhen» hat meine Schwester selbst geäussert.
- E2E-Test für alle drei Stellen mit Regler; betroffene Screenshots neu aufgenommen.

**Wie geprüft:** `npm run check`, Unit-Tests, E2E- und UI-Tests inklusive axe (hell und dunkel, Handy und Desktop), Build; Screenshots und Issue Map angesehen.

**Von mir entschieden:** Den Hinweis einbauen, Portfolio-Wunsch nicht in diesem Projekt umsetzen.
