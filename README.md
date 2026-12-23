# Projektdokumentation - Werkverzeichnis

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Werkverzeichnis – Preisrechner und Werkverzeichnis für selbständige Künstler:innen |
| Verfasser/in | Atheed Mohamed, W.BA.WIN.25HS.VZBISb |
| GitHub-Repository | https://github.com/Atheed03/PT_werkverzeichnis |
| Aktuelle App | https://werkverzeichnis-atheed.netlify.app |
| Getestete Version | _[Link; Commit/Tag]_ |
| Testzugänge | Nicht erforderlich |
| Figma / Referenz-Mockup | _[Direkter Link]_ |
| Weitere Artefakte [Optional] | _[Links, z. B. User Journey Map oder Projektboard]_ |

> **Zugriff:** Stellt sicher, dass alle Dozierenden auf das Repository, die App und die verlinkten Artefakte zugreifen können.

> **Testzugänge:** Verwendet eigens eingerichtete Testkonten mit unkritischen Daten. Bei einem öffentlichen Repository gebt ihr hier nur den vereinbarten Bereitstellungsweg an. Persönliche Passwörter, API-Schlüssel und andere Geheimnisse dürfen nicht im Repository stehen.

<!-- Zentrale Projektlinks ausschliesslich in der Projektübersicht pflegen. Spezifische Nachweise wie Codestellen oder Testprotokolle direkt im jeweiligen Fachkapitel verlinken. -->

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
    1. [Understand & Define](#31-understand--define)
    2. [Sketch](#32-sketch)
    3. [Decide](#33-decide)
    4. [Prototype](#34-prototype)
    5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

> **Hinweis:** Massgeblich sind die im **Unterricht** und auf **Moodle** kommunizierten Anforderungen.

<!-- Diese Vorlage ist für eine README.md im Repository gedacht. -->

<!-- WICHTIG: Reihenfolge, Nummerierung und Benennung der vorgegebenen Kapitel beibehalten. Als [Optional] gekennzeichnete Abschnitte dürfen entfallen, sofern in den Übungen nichts anderes verlangt wird. Ohne KI-Einsatz dürfen zudem die Unterkapitel 6.1–6.3 entfallen; die ausdrückliche Angabe dazu in Kap. 6 bleibt verpflichtend. Die in Kap. 4 vorgesehenen Einträge für einzelne Erweiterungen sind entsprechend zu ergänzen. -->

## 1. Ausgangslage
Kurz beschreiben, welches Problem adressiert wird und welches Ergebnis angestrebt ist. Wem nützt die Lösung, wer ist beteiligt oder betroffen?
- **Problem:** _[Das Problem ist identifiziert, verständlich beschrieben und optional mit Beispielen illustriert]_  
- **Ziele:** _[stichwortartig oder einige Sätze]_  
- **Primäre Zielgruppe:** _[kurz beschreiben]_  
- **Weitere Stakeholder [Optional]:** _[z. B. Verwaltung, Geschäftsleitung]_  


## 2. Lösungsidee
Beschreibt die Lösungsidee.
- **Kernfunktionalität:** _[Workflows kurz nennen und optional illustrieren]_  
- **Annahmen [Optional]:** _[welche Hypothesen werden geprüft?]_
- **Abgrenzung [Optional]:** _[Was gehört explizit nicht zum Umfang?]_

## 3. Vorgehen & Artefakte
Die Durchführung erfolgt phasenbasiert; dokumentiert die wichtigsten Ergebnisse je Phase.

### 3.1 Understand & Define
- **Zielgruppenverständnis:** _[Problemraumanalyse, Recherche, (Proto-)Personas]_
- **Wesentliche Erkenntnisse:** _[Stichpunkte]_

### 3.2 Sketch
- **Variantenüberblick:** _[kurz]_
- **Skizzen:** _[Mehrere Varianten; Unterschiede kurz dokumentieren.]_

### 3.3 Decide
- **Gewählte Variante & Begründung:** _[Entscheidkriterien nennen]_  
- **End-to-End-Ablauf:** _[Beschreibung inkl. User Journey Map]_  
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). _[Screenshots mit kurzen Beschreibungen]_

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
Beschreibt die Gestaltung und Interaktion.
> **Hinweis:** Hier wird der **Prototyp** beschrieben, nicht das **Mockup**.
- **Informationsarchitektur:** _[z. B. Seiten/Navigation: Konzept, nicht die technische Umsetzung]_
- **User Interface Design:** _[wichtige Screens: Screenshots mit kurzen Erläuterungen]_  
- **Designentscheidungen:** _[zentrale Entscheidungen und Begründungen]_

#### 3.4.2. Umsetzung (Technik)
Fasst die technische Realisierung zusammen.
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe). _[Verwendete Bibliotheken ergänzen, falls genutzt.]_
- **Tooling:** _[IDE/Erweiterungen, lokale/Cloud-Tools; den Einsatz von KI beschreibt ihr im Kapitel **KI-Deklaration**]_  
- **Vorgehen bei der Implementierung:** _[Wie wurde die Umsetzung schrittweise erarbeitet? Wie wurden Funktionen entwickelt, geprüft und überarbeitet? Bei KI-Unterstützung: Zusammenspiel zwischen eigener Arbeit und KI kurz beschreiben und für Details auf Kap. 6 verweisen.]_
- **Struktur & Komponenten:** _[Seiten, Routen, State/Stores, wichtige Komponenten]_
- **Daten & Schnittstellen:** _[Wie werden Daten gespeichert, verwaltet, abgerufen?]_
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge).
- **Besondere Entscheidungen:** _[z. B. Trade-offs, Vereinfachungen]_  

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** Separat deployt; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** _[welche Fragen sollen beantwortet werden?]_  
- **Vorgehen:** _[moderiert/unmoderiert; remote/on-site]_  
- **Stichprobe:** _[Mit wem wurde getestet? Profil; Anzahl]_  
- **Aufgaben/Szenarien:** _[Ausformulierte Testaufgaben]_  
- **Kennzahlen & Beobachtungen:** _[z. B. Erfolgsquote, Zeitbedarf, qualitative Findings]_  
- **Nachweise:** _[Verweise auf anonymisierte Testprotokolle, Beobachtungsnotizen, Auswertungstabellen oder andere geeignete Belege für die beschriebenen Beobachtungen und Resultate]_
- **Zusammenfassung der Resultate:** _[Wichtigste Erkenntnisse; 2-4 Sätze]_  
- **Abgeleitete Verbesserungen:** _[Anforderungen, die als nächstes umgesetzt werden sollten, priorisiert, kurz begründet. Umgesetzte Verbesserungen hier kurz beschreiben. Gehen sie über den Mindestumfang hinaus, zusätzlich nach dem Schema in Kap. 4 dokumentieren.]_

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

> **Hinweis zur Bewertung:** Nur dokumentierte Erweiterungen werden bewertet. Für nicht dokumentierte Erweiterungen oder Erweiterungen, deren Beschreibung bzw. Nachweise die folgenden Vorgaben nicht erfüllen, werden keine Punkte vergeben.

> **Verbindliche Struktur:** Jede Erweiterung muss vollständig und exakt nach dem Schema des jeweiligen Unterkapitels beschrieben werden. Alle Felder sind mit unveränderten Bezeichnungen und in der vorgegebenen Reihenfolge auszufüllen. Wiederholt das Schema für jede weitere Erweiterung und nummeriert die Einträge fortlaufend (4.1.2, 4.1.3 bzw. 4.2.2, 4.2.3). Zusätzliche Erläuterungen innerhalb der Felder sind möglich.

> **Erforderliche Nachweise:** Fügt zu jeder Erweiterung nach Möglichkeit mindestens einen aussagekräftigen Screenshot mit kurzer Erläuterung ein. Falls ein Screenshot nicht sinnvoll möglich ist, begründet dies kurz im Feld «Nachweise» und gebt einen anderen geeigneten Nachweis an. Bei Erweiterungen mit Code sind zusätzlich die relevanten Codestellen zu referenzieren, beispielsweise durch Links auf Dateien und die betreffenden Funktionen oder Zeilenbereiche.

### 4.1 Software-Erweiterungen
Hierzu gehören zusätzliche Funktionen und technische Verbesserungen am Prototyp.

#### 4.1.1 Login mit eigenem Werkverzeichnis pro Person
- **Beschreibung & Nutzen:** Künstler:innen registrieren sich mit Name, E-Mail und Passwort und sehen danach nur ihre eigenen Werke, Preise, Fotos und Einstellungen. Ohne Login hätte jede Person mit dem Link alle Werke und Preise sehen und ändern können. Für ein Verzeichnis mit Verkaufspreisen ist das nicht tragbar. Neue Konten können im Leerzustand «Beispieldaten laden», um die App sofort auszuprobieren (auch für die Usability-Tests).
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt, dass Daten erfasst und bearbeitet werden können. Benutzerkonten, Sessions, Zugriffsschutz und Datentrennung zwischen Personen gehen darüber hinaus.
- **Umsetzung:**
  - Passwörter werden mit `scrypt` aus `node:crypto` und zufälligem Salt gehasht und in konstanter Zeit verglichen ([`src/lib/server/passwort.js`](src/lib/server/passwort.js)).
  - Sessions liegen in MongoDB. Gespeichert wird nur der SHA-256-Hash des Tokens, abgelaufene Sessions löscht MongoDB über einen TTL-Index ([`src/lib/server/auth.js`](src/lib/server/auth.js), `ensureIndexes` in [`src/lib/server/db.js`](src/lib/server/db.js)).
  - Cookie `httpOnly`, `secure` und `SameSite=Lax` ([`src/lib/server/session-cookie.js`](src/lib/server/session-cookie.js)).
  - [`src/hooks.server.js`](src/hooks.server.js) lädt die Session bei jeder Anfrage, leitet nicht angemeldete Personen auf `/login` um und merkt sich die Zielseite (nur interne Pfade, kein Open Redirect).
  - Jede Datenbankabfrage filtert nach `userId` ([`src/lib/server/werke.js`](src/lib/server/werke.js)). Ein fremdes Werk ergibt auch über die direkte URL eine 404-Seite.
  - Seiten: [`/login`](src/routes/login), [`/registrieren`](src/routes/registrieren), [`/abmelden`](src/routes/abmelden); Beispieldaten: `ladeBeispieldaten` in `werke.js`.
  - Umgesetzt in PR [#9](https://github.com/Atheed03/PT_werkverzeichnis/pull/9), Issue [#2](https://github.com/Atheed03/PT_werkverzeichnis/issues/2).
- **Nachweise:**

  | Anmelden | Nach «Beispieldaten laden» | Fremdes Werk per URL |
  |---|---|---|
  | ![Login](docs/screenshots/login.png) | ![Werke mit Beispieldaten](docs/screenshots/werke-beispieldaten.png) | ![404](docs/screenshots/fremdes-werk-404.png) |

  Rechts: Konto B ruft die URL eines Werks von Konto A auf und erhält «Nicht gefunden». Tests: [`src/lib/server/passwort.test.js`](src/lib/server/passwort.test.js), Registrierung/Anmeldung in [`src/lib/validierung.test.js`](src/lib/validierung.test.js).
- **Bezug zur Evaluation:** Nein.

#### 4.1.2 Foto-Upload pro Werk
- **Beschreibung & Nutzen:** Zu jedem Werk kann ein Foto aufgenommen oder ausgewählt werden. Es erscheint in der Übersicht und im Werkdetail und kann beim Bearbeiten geändert oder entfernt werden. Künstler:innen erkennen ihre Werke über das Bild schneller als über den Titel. Im Referenz-Mockup war das Foto bereits als optionales Feld vorgesehen.
- **Abgrenzung zum Mindestumfang:** Datei-Upload, Bildverarbeitung im Browser und geschützte Auslieferung gehören nicht zum Mindestumfang.
- **Umsetzung:**
  - Das Foto wird im Browser auf maximal 1600 px verkleinert (Canvas, JPEG), bevor es hochgeladen wird ([`src/lib/components/FotoAuswahl.svelte`](src/lib/components/FotoAuswahl.svelte), `verkleinern`). Ein Handyfoto mit 1.4 MB wird so zu ca. 0.24 MB.
  - Format und Grösse werden im Browser und auf dem Server geprüft ([`src/lib/bild.js`](src/lib/bild.js)).
  - Speicherung in MongoDB (Collection `bilder`), Auslieferung über [`src/routes/bilder/[id]/+server.js`](src/routes/bilder/[id]/+server.js) nur an die Besitzerin, mit langem Browser-Cache.
  - Beim Ersetzen, Entfernen und Löschen eines Werks wird das alte Foto mitgelöscht (`aktualisiereWerk`, `loescheWerk` in `werke.js`).
  - PR [#10](https://github.com/Atheed03/PT_werkverzeichnis/pull/10), Issue [#3](https://github.com/Atheed03/PT_werkverzeichnis/issues/3).
- **Nachweise:**

  | Vorschau im Formular | Übersicht mit Foto |
  |---|---|
  | ![Foto-Vorschau](docs/screenshots/foto-vorschau.png) | ![Übersicht mit Foto](docs/screenshots/foto-uebersicht.png) |

  Tests: [`src/lib/bild.test.js`](src/lib/bild.test.js).
- **Bezug zur Evaluation:** Nein.

#### 4.1.3 Dunkelmodus
- **Beschreibung & Nutzen:** In den Einstellungen kann zwischen Hell, Dunkel und System gewählt werden. Wer abends oder in dunklen Ateliers arbeitet, wird weniger geblendet.
- **Abgrenzung zum Mindestumfang:** Ein zweites Farbschema mit eigener Einstellung ist nicht gefordert.
- **Umsetzung:**
  - Alle Farben sind in [`src/app.css`](src/app.css) einmal mit der CSS-Funktion `light-dark()` definiert, der Browser wählt anhand von `color-scheme`. Feste Farben in Komponenten wurden durch Variablen ersetzt.
  - Die Wahl wird pro Gerät als Cookie gespeichert ([`src/lib/darstellung.js`](src/lib/darstellung.js)). [`src/hooks.server.js`](src/hooks.server.js) setzt `data-design` bereits auf dem Server, darum flackert die Seite beim Laden nicht.
  - Segment-Schalter als eigene, mit Tastatur bedienbare Komponente ([`src/lib/components/Auswahlgruppe.svelte`](src/lib/components/Auswahlgruppe.svelte)).
  - PR [#11](https://github.com/Atheed03/PT_werkverzeichnis/pull/11), Issue [#4](https://github.com/Atheed03/PT_werkverzeichnis/issues/4).
- **Nachweise:**

  | Übersicht dunkel | Einstellungen dunkel |
  |---|---|
  | ![Werke dunkel](docs/screenshots/dunkel-werke.png) | ![Einstellungen dunkel](docs/screenshots/dunkel-einstellungen.png) |

  Test: [`src/lib/darstellung.test.js`](src/lib/darstellung.test.js).
- **Bezug zur Evaluation:** Nein.

#### 4.1.4 Sprache Deutsch / Englisch
- **Beschreibung & Nutzen:** Die ganze App ist auf Deutsch und Englisch verfügbar, umschaltbar in den Einstellungen und auf der Login-Seite. Galerien, Messen und Käufer:innen sind oft international. Wer seine Werkliste zeigt oder weitergibt, braucht sie auch auf Englisch.
- **Abgrenzung zum Mindestumfang:** Mehrsprachigkeit ist nicht gefordert.
- **Umsetzung:**
  - Eigene Wörterbücher [`src/lib/i18n/de.js`](src/lib/i18n/de.js) und [`en.js`](src/lib/i18n/en.js) und Funktion `t()` mit Platzhaltern ([`src/lib/i18n/index.js`](src/lib/i18n/index.js), [`uebersetze.js`](src/lib/i18n/uebersetze.js)).
  - Validierung und Server liefern nur Schlüssel (z. B. `f.breite_zahl`), übersetzt wird in der Oberfläche.
  - Sprache per Cookie; ohne Cookie entscheidet die Browsersprache. `<html lang>` wird passend gesetzt (Screenreader).
  - Beträge (CHF 1'150 / CHF 1,150), Datum und Techniken sprachabhängig.
  - PR [#12](https://github.com/Atheed03/PT_werkverzeichnis/pull/12), Issue [#5](https://github.com/Atheed03/PT_werkverzeichnis/issues/5).
- **Nachweise:**

  | Übersicht | Preis berechnen | Einstellungen |
  |---|---|---|
  | ![Works](docs/screenshots/en-werke.png) | ![Calculate price](docs/screenshots/en-preis.png) | ![Settings](docs/screenshots/en-einstellungen.png) |

  Tests: [`src/lib/i18n/uebersetze.test.js`](src/lib/i18n/uebersetze.test.js) prüft u. a., dass beide Wörterbücher dieselben Schlüssel und Platzhalter haben.
- **Bezug zur Evaluation:** Nein.

#### 4.1.5 Wünsche aus dem Usability-Test
- **Beschreibung & Nutzen:** Die beiden Testpersonen vom 16.12. haben alle Aufgaben gelöst, aber konkrete Wünsche geäussert. Sieben davon sind umgesetzt: Verkauf rückgängig machen, Beispielwerke mit Bildern, Beschreibung pro Werk, Status «reserviert», geplante Werke und Aufträge, Währung USD und Versandkosten. Damit bildet die App den Alltag von Künstler:innen besser ab: Werke werden zuerst geplant oder bestellt, dann reserviert, verkauft und verschickt.
- **Abgrenzung zum Mindestumfang:** Gefordert ist die Evaluation. Das Umsetzen der Ergebnisse und das erneute Testen gehen darüber hinaus.
- **Umsetzung:**
  - Status-Ablauf geplant → verfügbar → reserviert → verkauft; erlaubte Wechsel werden im Server geprüft ([`src/routes/werke/[id]/+page.server.js`](src/routes/werke/[id]/+page.server.js)).
  - «Rückgängig» direkt in der Meldung nach dem Verkauf, stellt den Status davor wieder her. Meldungen kommen über ein kurzlebiges Cookie statt über die URL ([`src/lib/server/meldung.js`](src/lib/server/meldung.js)).
  - Neue Felder Beschreibung (bis 1000 Zeichen) und Versand; der Versand wird zum «Preis mit Versand» addiert, aber nicht gerundet ([`src/lib/preis.js`](src/lib/preis.js), [`src/lib/validierung.js`](src/lib/validierung.js)).
  - Im Schnellrechner «Als geplantes Werk speichern», im Formular Auswahl «Fertig» oder «Geplant / Auftrag».
  - Fünf Beispielwerke mit eigens gemalten Bildern (keine fremden Bildrechte).
  - Nicht umgesetzt: ein öffentlicher Feed wie bei Instagram (TP2). Das Werkverzeichnis ist bewusst privat, ein Feed wäre ein eigenes Produkt mit Freigaben, Moderation und Datenschutz. Als nächster Schritt denkbar: eine öffentliche, schreibgeschützte Werkliste pro Person, die man gezielt teilt.
  - PR [#20](https://github.com/Atheed03/PT_werkverzeichnis/pull/20), Issue [#19](https://github.com/Atheed03/PT_werkverzeichnis/issues/19); «Rückgängig» und Beispielbilder in PR [#18](https://github.com/Atheed03/PT_werkverzeichnis/pull/18).
- **Nachweise:**

  | Rückgängig nach dem Verkauf | Reserviert | Geplanter Auftrag | Rechner mit Versand |
  |---|---|---|---|
  | ![Rückgängig](docs/screenshots/feedback-rueckgaengig.png) | ![Reserviert](docs/screenshots/feedback-reserviert.png) | ![Geplant](docs/screenshots/feedback-geplant.png) | ![Versand](docs/screenshots/feedback-rechner-versand.png) |

  Tests: E2E-Abläufe TP1/TP2 in [`tests/e2e/aufgaben.spec.js`](tests/e2e/aufgaben.spec.js), Status-Wechsel und Grenzwerte in [`tests/blackbox/eingaben.spec.js`](tests/blackbox/eingaben.spec.js), Übersicht im [Testbericht](docs/tests/testbericht.md#wünsche-aus-dem-usability-test-pr-20).
- **Bezug zur Evaluation:** Ja. Jeder Punkt geht auf eine Beobachtung oder einen Wunsch aus dem Usability-Test zurück (siehe [3.5](#35-validate)).

### 4.2 Weitere Erweiterungen
Hierzu gehören beispielsweise zusätzliche Methoden, Planungs- und Analyseartefakte, Verbesserungen der Projektorganisation oder Anpassungen eines KI-Agenten-Workflows.

#### 4.2.1 Issue-Management, Pull Requests und CI
- **Beschreibung & Nutzen:** Jede Erweiterung wurde als GitHub-Issue mit Aufgaben und Akzeptanzkriterien geplant, in einem eigenen Branch umgesetzt und über einen Pull Request in `main` übernommen. Eine GitHub Action prüft jeden Push und Pull Request automatisch. Fehler fallen so vor dem Deploy auf, und jede Änderung ist nachvollziehbar.
- **Abgrenzung zum Mindestumfang:** Gefordert ist ein GitHub-Repository. Issues, Meilenstein, Labels, Pull Requests mit Vorlage und automatische Prüfung gehen darüber hinaus.
- **Umsetzung:**
  - Issues [#1–#7](https://github.com/Atheed03/PT_werkverzeichnis/issues?q=is%3Aissue) mit Labels (`feature`, `organisation`, `evaluation`, `dokumentation`) und Meilenstein «Finale Abgabe».
  - Branches `feature/…`, `chore/…`; Pull Requests [#8–#12](https://github.com/Atheed03/PT_werkverzeichnis/pulls?q=is%3Apr) mit `Closes #…`.
  - [`.github/workflows/ci.yml`](.github/workflows/ci.yml): `npm run check`, Unit-Tests mit Abdeckung, `npm run build` und alle Browser-Tests (siehe [4.2.3](#423-teststrategie-mit-sieben-testarten)).
  - [`.github/pull_request_template.md`](.github/pull_request_template.md): Prüf-Checkliste und Abschnitt zum KI-Einsatz.
  - Netlify erstellt pro Pull Request eine Deploy Preview, Merge in `main` deployt automatisch.
- **Nachweise:** _[Screenshot der Issue-Liste und eines Pull Requests mit grünem CI-Check einfügen]_. Links: [Issues](https://github.com/Atheed03/PT_werkverzeichnis/issues?q=is%3Aissue), [Pull Requests](https://github.com/Atheed03/PT_werkverzeichnis/pulls?q=is%3Apr), [Actions](https://github.com/Atheed03/PT_werkverzeichnis/actions).
- **Bezug zur Evaluation:** Nein.

#### 4.2.2 KI-Agenten-Workflow im Repository (AGENTS.md, Prompt-Dateien, MCP)
- **Beschreibung & Nutzen:** Der KI-Agent bekommt seinen Kontext aus dem Repository statt aus jedem Chat neu: Projektregeln, wiederverwendbare Aufträge und Zugriff auf aktuelle Dokumentation und die Datenbank. Ergebnisse werden dadurch einheitlicher, und der Ablauf ist für andere nachvollziehbar.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt die Dokumentation des KI-Einsatzes. Eine versionierte Agent-Konfiguration mit Prompt-Rezepten und MCP-Anbindung geht darüber hinaus (in der Aufgabenstellung als Beispiel genannt).
- **Umsetzung:**
  - [`AGENTS.md`](AGENTS.md): Stack, Struktur, Preisformel, Konventionen (z. B. `userId`-Filter, Texte nur über `t()`), Arbeitsablauf Issue → Branch → PR → CI.
  - [`.github/copilot-instructions.md`](.github/copilot-instructions.md) verweist GitHub Copilot in VS Code auf `AGENTS.md`.
  - Prompt-Dateien in [`.github/prompts/`](.github/prompts): Feature aus Issue umsetzen, Tests ergänzen, KI-Protokoll nachführen.
  - [`.vscode/mcp.json`](.vscode/mcp.json): Svelte-MCP-Server (aktuelle Svelte/SvelteKit-Doku) und MongoDB-MCP-Server nur lesend (`--readOnly`); der Connection String wird beim Start abgefragt und nicht gespeichert.
  - Laufendes Protokoll in [`docs/ki-einsatz.md`](docs/ki-einsatz.md).
- **Nachweise:** _[Screenshot von VS Code: MCP-Server aktiv bzw. Prompt-Datei im Chat ausgewählt]_. Konfigurationen siehe Links oben.
- **Bezug zur Evaluation:** Nein.

#### 4.2.3 Teststrategie mit sieben Testarten
- **Beschreibung & Nutzen:** Die App wird mit Unit-, Whitebox-, Blackbox-, End-to-End-, Smoke-, UI/UX- und Penetrationstests geprüft. Alle laufen automatisch bei jedem Pull Request, der Smoke-Test zusätzlich gegen die Deploy Preview, nach jedem Deploy und täglich gegen die Live-App. Fehler wie der Datenbank-Ausfall vom 16.12. fallen so sofort auf, und Änderungen können nichts Bestehendes unbemerkt kaputt machen.
- **Abgrenzung zum Mindestumfang:** Gefordert sind ein funktionsfähiger Prototyp und eine Evaluation mit Testpersonen. Automatisierte Tests über alle Ebenen, Abdeckungsmessung, Barrierefreiheitsprüfung und ein Penetrationstest gehen darüber hinaus.
- **Umsetzung:**
  - 355 automatisierte Tests: 167 mit Vitest (`src/**/*.test.js`), 188 mit Playwright in Chrome auf Handygrösse ([`tests/`](tests)).
  - Abdeckung von Logik und Server-Code von 41 % auf 99 % (Zweige 48 % → 94 %), Mindestwert in der CI. Die Server-Tests laufen in der CI zusätzlich gegen eine echte MongoDB.
  - Blackbox-Tests aus Äquivalenzklassen und Grenzwerten, E2E-Tests mit den vier Aufgaben aus dem Usability-Test, axe-core (WCAG 2.2 AA) hell und dunkel, Penetrationstest nach OWASP Top 10.
  - [`.github/workflows/smoke-live.yml`](.github/workflows/smoke-live.yml): Smoke-Test nach jedem Deploy und täglich gegen die Live-App, in Pull Requests gegen die Deploy Preview (sofern sie nicht mit einem Netlify-Login geschützt ist).
  - Zwei Runden: Die Erstprüfung ergab 14 Befunde (keiner kritisch oder hoch, Bewertung 86/100). Alle sind behoben und mit Regressionstests abgesichert (PR [#18](https://github.com/Atheed03/PT_werkverzeichnis/pull/18)), z. B. Login-Bremse, Content Security Policy, Prüfung der Foto-Datei, Tippflächen 44 px. Nachtest: 96/100.
- **Nachweise:** [Testbericht mit allen Testfällen, Befunden und Bewertung](docs/tests/testbericht.md), Testberichte als Artefakte in [GitHub Actions](https://github.com/Atheed03/PT_werkverzeichnis/actions). PR [#16](https://github.com/Atheed03/PT_werkverzeichnis/pull/16), Issues [#15](https://github.com/Atheed03/PT_werkverzeichnis/issues/15) und [#17](https://github.com/Atheed03/PT_werkverzeichnis/issues/17).
- **Bezug zur Evaluation:** Ja. Die Aufgaben A1–A4 des Usability-Tests und die umgesetzten Wünsche (4.1.5) laufen als E2E-Tests mit.

## 5. Projektorganisation [Optional]

> **Hinweis:** Verbesserungen der Projektorganisation, für die Erweiterungspunkte beansprucht werden, müssen nach dem Schema in Kap. 4.2 dokumentiert werden. Verweist dort bei Bedarf auf die Beschreibung in diesem Kapitel, um Wiederholungen zu vermeiden.

Beispiele:
- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge). Code in `src/` (Logik in `src/lib/`, Serverzugriff in `src/lib/server/`, Seiten in `src/routes/`), Dokumentation und Screenshots in `docs/`, Projektregeln für KI-Agenten in `AGENTS.md`, GitHub-Konfiguration in `.github/`.
- **Issue-Management:** Siehe [4.2.1](#421-issue-management-pull-requests-und-ci).
- **Commit-Praxis:** Conventional Commits auf Deutsch (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `style:`), kleine Commits pro Arbeitsschritt mit Verweis auf das Issue (`Refs #…`, `Closes #…`). Commits mit KI-Beteiligung tragen die Zeile `Co-Authored-By: Claude`.

## 6. KI-Deklaration
Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

> **Hinweis:** Dokumentiert den KI-Einsatz im gesamten Projekt, einschliesslich der Implementierung und eines allfälligen Einsatzes von KI-Agenten (Agentic Coding). Beschreibt die tatsächlich praktizierte Arbeitsweise. Falls keine KI eingesetzt wurde, gebt dies ausdrücklich an; die Unterkapitel 6.1–6.3 können dann entfallen.

### 6.1 KI-Tools
- **Eingesetzte Tools**: _[z. B. Copilot, ChatGPT, Claude, lokale Modelle; Version/Variante wenn bekannt]_
- **Zweck & Umfang**: _[wie, wofür und in welchem Ausmass wurde KI eingesetzt (z. B. Textentwürfe, Codevorschläge, Tests, Refactoring); welche Teile stammen (ganz/teilweise) aus KI-Unterstützung?]_
- **Eigene Leistung (Abgrenzung):** _[was ist eigenständig erarbeitet/überarbeitet worden?]_

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** _[Wie wurde mit KI gearbeitet? Welche Aufgaben wurden selbst übernommen, welche an KI übertragen? Bei Agentic Coding: Welche Handlungsspielräume hatten die Agenten und wann wurde eingegriffen?]_
- **Prompt-Vorgehen & Kontext:** _[Wie wurden Aufgaben formuliert und relevante Informationen bereitgestellt? Grundlegende Vorgehensweise beschreiben; konkrete Prompts höchstens als Beispiele aufführen.]_
- **Konfiguration & Werkzeuge:** _[Falls verwendet: projektspezifische Agenten-Anweisungen, Konfigurationen, Kontextdateien und Tool-Anbindungen beschreiben und im Repository referenzieren. Andernfalls: «Keine».]_
- **Prüfung & Überarbeitung:** _[Wie wurden KI-Ergebnisse auf Korrektheit, Qualität und Urheberrecht/Quellen geprüft? Wie wurden Fehler erkannt und Ergebnisse überarbeitet?]_

### 6.3 Reflexion
_[Nutzen, Grenzen, Risiken/Qualitätssicherung, ...]_

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten. Diese Angaben sind verpflichtend, auch wenn der Anhang weggelassen wird. Sie können alternativ an den betreffenden Stellen der Dokumentation oder in einer verlinkten Quellenübersicht im Repository stehen. Erforderliche Hinweise direkt im Code oder bei verwendeten Inhalten bleiben zusätzlich bestehen.

Beispiele:
- **Quellen:** _[verwendete fremde Inhalte; Quelle/Link; Lizenz bzw. Nutzungsbedingungen]_
- **Testskript & Materialien:** _[Link/Datei]_  
- **Rohdaten/Auswertung:** _[Link/Datei]_  

