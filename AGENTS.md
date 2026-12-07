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
- `npm run check` – Typprüfung (svelte-check, JSDoc)
- `npm run build` – Produktions-Build

## Projektstruktur

- `src/lib/preis.js` – Preisformel und Formatierung (reine Funktionen, getestet)
- `src/lib/validierung.js` – Validierung der Formulardaten (reine Funktionen, getestet)
- `src/lib/server/db.js` – Verbindung zu MongoDB; ohne `MONGODB_URI` im Dev-Modus In-Memory-Speicher
- `src/lib/server/werke.js` – Datenzugriff (Werke, Einstellungen)
- `src/lib/components/` – UI-Komponenten
- `src/routes/` – Seiten: `/`, `/werke/neu`, `/werke/[id]`, `/werke/[id]/bearbeiten`, `/rechner`, `/einstellungen`

## Konventionen

- Svelte 5 Runes (`$state`, `$derived`, `$props`), keine Legacy-Syntax.
- Logik als reine Funktionen in `src/lib/`, UI in `src/routes/` und `src/lib/components/`.
- Formulare mit Form Actions (`+page.server.js`) und `use:enhance`. Validierung immer auch serverseitig.
- Imports über `#lib/...` mit Dateiendung.
- UI-Texte auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»), Code und Kommentare auf Englisch.
- Gestaltung nach Mockup: Schrift Inter, Akzent `#1F5FAD`, Text `#1A1A1A`, Rand 20 px, Felder 48 px, Buttons 52 px.

## Preisformel

`Preis = (Breite + Höhe) × Faktor + Material`, gerundet auf den Rundungsschritt aus den Einstellungen.
Beispiel: (60 + 80) × 7.5 + 100 = CHF 1'150.

## Arbeitsregeln

- Für jede Funktion in `src/lib/preis.js` und `src/lib/validierung.js` Tests schreiben.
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
