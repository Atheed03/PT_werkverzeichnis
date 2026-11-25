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
