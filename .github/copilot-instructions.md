# Hinweise für KI-Assistenten

Die verbindlichen Projektregeln stehen in [`AGENTS.md`](../AGENTS.md). Lies sie vor jeder Änderung.

Kurzfassung:

- SvelteKit 3, Svelte 5 Runes, JavaScript mit JSDoc
- Logik als reine Funktionen in `src/lib/` mit Vitest-Tests
- Datenzugriff nur über `src/lib/server/`
- Vor jedem Commit: `npm run check`, `npm run test`, `npm run build`
