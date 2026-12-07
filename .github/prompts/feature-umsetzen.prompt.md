---
mode: agent
description: Ein Feature aus einem GitHub-Issue umsetzen
---

Setze das Issue #${input:issue:Issue-Nummer} um.

1. Lies `AGENTS.md` und das Issue (Aufgaben und Akzeptanzkriterien).
2. Erstelle einen Branch `feature/<kurzname>`.
3. Lege reine Logik in `src/lib/` ab und schreibe zuerst Tests dafür.
4. Setze die Oberfläche nach dem Figma-Mockup um (Farben und Abstände aus `src/app.css`).
5. Alle Texte über `t()` in beiden Sprachen (`de`, `en`).
6. Führe `npm run check`, `npm run test` und `npm run build` aus und behebe Fehler.
7. Mache kleine Commits nach Conventional Commits auf Deutsch.
8. Ergänze `docs/ki-einsatz.md`: Auftrag, was gemacht wurde, wie geprüft, was nicht funktioniert hat.
9. Fasse am Ende zusammen, was ich im Browser selbst testen soll.
