# AGENTS.md – Werkverzeichnis

## Projekt

Prototyp im Modul Prototyping (ZHAW). Webapp für selbständige Künstlerinnen und Künstler:
Werke erfassen, Verkaufspreis berechnen, Werkverzeichnis mit Status (verfügbar/verkauft) führen.
Referenz-Mockup: Figma «Werkverzeichnis – Übung 10» (8 Screens, iPhone 17, 402 × 874).

Stack: SvelteKit 3 (Svelte 5, JavaScript mit JSDoc), MongoDB (offizieller Treiber `mongodb`),
Vitest, Deployment auf Netlify (`@sveltejs/adapter-netlify`).

## Befehle

- `npm run dev` – Entwicklungsserver
- `npm run test` – Unit-Tests (Vitest)
- `npm run test:coverage` – Unit- und Whitebox-Tests mit Abdeckung (Mindestwert 90 %)
- `npm run test:e2e` – alle Browser-Tests mit Playwright (E2E, Blackbox, Sicherheit, UI/UX, Smoke)
- `npm run test:smoke` – nur Smoke-Tests; mit `BASE_URL=…` gegen die Live-App
- `npm run check` – Typprüfung (svelte-check, JSDoc)
- `npm run build` – Produktions-Build

## Projektstruktur

- `src/lib/preis.js` – Preisformel und Formatierung (reine Funktionen, getestet)
- `src/lib/validierung.js` – Validierung der Formulardaten (reine Funktionen, getestet)
- `src/lib/bild.js`, `src/lib/darstellung.js` – Foto-Prüfung, Hell/Dunkel
- `src/lib/i18n/` – Wörterbücher DE/EN und `t()`
- `src/lib/server/auth.js`, `passwort.js`, `bremse.js` – Login, Sessions, Passwort-Hashing, Login-Bremse
- `src/lib/server/meldung.js` – einmalige Meldungen nach Weiterleitungen (Cookie, nie Text aus der URL)
- `src/lib/server/bilder.js` – Fotos in MongoDB
- `src/hooks.server.js` – Session, Zugriffsschutz, Sprache und Darstellung
- `src/lib/server/db.js` – Verbindung zu MongoDB; ohne `MONGODB_URI` im Dev-Modus In-Memory-Speicher
- `src/lib/server/werke.js` – Datenzugriff (Werke, Einstellungen)
- `src/lib/components/` – UI-Komponenten
- `src/routes/` – Seiten: `/`, `/werke/neu`, `/werke/[id]`, `/werke/[id]/bearbeiten`, `/rechner`, `/einstellungen`, `/login`, `/registrieren`, `/abmelden`, `/sprache`, `/bilder/[id]`

## Konventionen

- Svelte 5 Runes (`$state`, `$derived`, `$props`), keine Legacy-Syntax.
- Logik als reine Funktionen in `src/lib/`, UI in `src/routes/` und `src/lib/components/`.
- Formulare mit Form Actions (`+page.server.js`) und `use:enhance`. Validierung immer auch serverseitig.
- Imports über `#lib/...` mit Dateiendung.
- UI-Texte nie fest im Markup: immer `t('schluessel')` aus `#lib/i18n/index.js`, Texte in `src/lib/i18n/de.js` und `en.js` (Deutsch in Schweizer Schreibweise, «ss» statt «ß»). Server und Validierung geben nur Schlüssel zurück (`f.*`). Code und Kommentare auf Englisch.
- Jede Abfrage in `src/lib/server/` filtert nach `userId` der angemeldeten Person.
- Gestaltung nach Mockup: Schrift Inter, Akzent `#1F5FAD`, Text `#1A1A1A`, Rand 20 px, Felder 48 px, Buttons 52 px.

## Status eines Werks

`geplant` → `verfuegbar` → `reserviert` → `verkauft`. Erlaubte Wechsel prüft `src/routes/werke/[id]/+page.server.js`;
verkaufen nur aus «verfügbar» oder «reserviert», «Rückgängig» stellt den Status vor dem Verkauf wieder her.

## Preisformel

`Preis = (Breite + Höhe) × Faktor + Material`, gerundet auf den Rundungsschritt aus den Einstellungen.
Beispiel: (60 + 80) × 7.5 + 100 = CHF 1'150. Versand wird danach addiert und nicht gerundet («Preis mit Versand»).

## Arbeitsregeln

- Für jede Funktion in `src/lib/preis.js` und `src/lib/validierung.js` Tests schreiben.
- Neue Server-Funktionen mit Tests gegen die In-Memory-DB absichern, neue Abläufe mit einem Playwright-Test in `tests/`.
- Behobene Befunde aus `docs/tests/testbericht.md`: `test.fail` bzw. `it.fails` im zugehörigen Test entfernen.
- Vor jedem Commit müssen `npm run check`, `npm run test` und `npm run build` durchlaufen.
- Keine neuen Dependencies ohne Rückfrage.
- Keine Geheimnisse im Repo: `MONGODB_URI` nur in `.env` (lokal) bzw. in Netlify.
- Commits: Conventional Commits auf Deutsch, z. B. `feat: Werk als verkauft markieren`.
- Nach jedem Arbeitsschritt `docs/ki-einsatz.md` ergänzen (was der Agent gemacht hat, was geprüft wurde).

## Arbeitsablauf mit GitHub

1. Jede Änderung hat ein Issue (Aufgaben + Akzeptanzkriterien).
2. Branch pro Issue: `feature/…`, `fix/…`, `chore/…`, `docs/…`.
3. Pull Request mit Vorlage (`.github/pull_request_template.md`), `Closes #<nr>`.
4. CI (`.github/workflows/ci.yml`) muss grün sein, Netlify erstellt eine Deploy Preview.
5. Merge in `main` → automatischer Deploy auf Netlify.

## KI-Werkzeuge im Repo

- `.github/copilot-instructions.md` – verweist Copilot auf diese Datei
- `.github/prompts/*.prompt.md` – wiederverwendbare Aufträge (Feature umsetzen, Tests ergänzen, KI-Protokoll)
- `.vscode/mcp.json` – MCP-Server für VS Code:
  - `svelte`: aktuelle Svelte/SvelteKit-Dokumentation für den Agent
  - `mongodb`: Lesezugriff auf die Datenbank (`--readOnly`), Connection String wird beim Start abgefragt
