# Projektdokumentation - Werkverzeichnis

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Werkverzeichnis – Preisrechner und Werkverzeichnis für selbständige Künstler:innen |
| Verfasser/in | Atheed Mohamed, W.BA.WIN.25HS.VZBISb |
| GitHub-Repository | https://github.com/Atheed03/PT_werkverzeichnis |
| Aktuelle App | https://werkverzeichnis-atheed.netlify.app |
| Getestete Version | Commit [`99c0ec0`](https://github.com/Atheed03/PT_werkverzeichnis/commit/99c0ec0) (Usability-Test 16.12.2026), separat deployt: [Permalink des Netlify-Deploys vom 16.12.2026](https://6b228c2ea1a7c34404315ab4--werkverzeichnis-atheed.netlify.app) |
| Testzugänge | Eigenes Konto unter [/registrieren](https://werkverzeichnis-atheed.netlify.app/registrieren) anlegen (ohne E-Mail-Bestätigung), danach «Beispieldaten laden». Zusätzlich ein Testkonto mit Daten: Zugangsdaten im Kommentarfeld der Moodle-Abgabe. |
| Figma / Referenz-Mockup | _[Figma-Prototype-Link einfügen]_ |
| Weitere Artefakte [Optional] | [Personas](#31-understand--define), [User Journey Map](#33-decide), [Usability-Protokoll](docs/usability/protokoll.md), [Issue Map](docs/usability/issue-map.png), [Testbericht](docs/tests/testbericht.md), [KI-Protokoll](docs/ki-einsatz.md), [Issues](https://github.com/Atheed03/PT_werkverzeichnis/issues?q=is%3Aissue), [Pull Requests](https://github.com/Atheed03/PT_werkverzeichnis/pulls?q=is%3Apr) |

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
- **Problem:** Selbständige Künstler:innen legen Preise oft aus dem Bauch fest und führen ihre Werke verstreut, im Notizbuch, in Excel oder nur auf Instagram. Daraus entstehen drei Probleme:
  - **Uneinheitliche Preise:** Vergleichbare Werke kosten unterschiedlich viel. Beispiel (Persona Kia): An der Ausstellung nennt sie für ein Bild 60 × 80 cm einen anderen Preis als eine Woche später bei einer Anfrage auf Instagram, weil ihre Excel-Liste veraltet ist.
  - **Vergessene Kosten:** Material, Rahmen und Brennkosten gehen in der Kalkulation unter, vor allem bei vielen kleinen Stücken.
  - **Fehlender Überblick:** Unklar ist, welche Werke noch verfügbar und welche verkauft sind. Das ist heikel, wenn eine Galerie oder Kundin nachfragt.
- **Ziele:**
  - Einen nachvollziehbaren, konsistenten Verkaufspreis in unter einer Minute berechnen.
  - Alle Werke an einem Ort führen, mit Status (verfügbar, verkauft) und Preis.
  - Unterwegs am Handy nutzbar, zum Beispiel am Marktstand oder an einer Ausstellung.
  - Ohne Vorwissen bedienbar: Die Kernabläufe gelingen ohne Hilfe (geprüft in [3.5](#35-validate)).
- **Primäre Zielgruppe:** Selbständige bildende Künstler:innen (Malerei, Illustration, Keramik), die ihre Werke selbst verkaufen, an Märkten, Ausstellungen oder online. Sie arbeiten meist allein, erledigen vieles am Smartphone und haben weder Zeit noch Lust auf Buchhaltungssoftware. Beschrieben in drei Proto-Personas ([3.1](#31-understand--define)).
- **Weitere Stakeholder [Optional]:**
  - **Käufer:innen:** erhalten einen fairen, begründbaren Preis.
  - **Galerien und Ausstellungsorte:** fragen nach verfügbaren Werken und brauchen verlässliche Angaben.
  - **Läden mit Kommissionsware:** sind betroffen, wenn Künstler:innen den Überblick über ihre Stücke verlieren.


## 2. Lösungsidee
Beschreibt die Lösungsidee.
- **Kernfunktionalität:** Eine Webapp verbindet einen **Preisrechner** mit einem **Werkverzeichnis**. Der Preis wird nach einer einfachen, sichtbaren Formel berechnet: **(Breite + Höhe) × Künstlerfaktor + Material**, gerundet auf einen wählbaren Schritt. Beispiel: (60 + 80) × 7.5 + 100 = CHF 1'150. Der Künstlerfaktor (3 = Einstieg bis 15 = etabliert) bildet Erfahrung und Bekanntheit ab.

  | Workflow | Ablauf |
  |---|---|
  | **Werk erfassen und Preis festlegen** (Hauptworkflow) | Werke → «+ Neu» → Schritt 1: Foto, Titel, Technik, Masse → Schritt 2: Faktor, Material, Aufschlüsselung und ähnliche eigene Werke → speichern → Werkdetail |
  | **Werk verkaufen** | Werkdetail → «Als verkauft» → Dialog mit Verkaufsdatum → Übersicht mit Meldung und «Rückgängig» |
  | **Verfügbare Werke finden** | Werke → Filter «Verfügbar» (bzw. «Verkauft», «Reserviert», «Geplant») |
  | **Preis schätzen ohne Speichern** | Rechner → Masse, Faktor, Material → Preis, optional als Werk übernehmen |
  | **Werk bearbeiten oder löschen** | Werkdetail → «Bearbeiten» (Preis wird neu berechnet) bzw. «Werk löschen» mit Bestätigung |
  | **Standardwerte einstellen** | Einstellungen → Standardfaktor, Währung, Rundung (dazu Darstellung, Sprache, Konto) |

  ```mermaid
  flowchart LR
    L[Login / Registrieren] --> W[Werke]
    W -->|+ Neu| S1[Neues Werk<br/>Schritt 1] --> S2[Preis berechnen<br/>Schritt 2] --> D[Werkdetail]
    W -->|Karte| D
    D -->|Bearbeiten| S1
    D -->|Als verkauft| V{{Dialog<br/>Verkaufsdatum}} --> W
    W <--> R[Schnellrechner]
    R -->|Als Werk erfassen| S1
    W <--> E[Einstellungen]
  ```
- **Annahmen [Optional]:** Die folgenden Hypothesen wurden im Usability-Test geprüft ([3.5](#35-validate)):
  - **H1:** Nutzer:innen finden die Kernabläufe (erfassen, verkaufen, filtern, schätzen) ohne Hilfe. → Fragen F1, F3, F4, F5
  - **H2:** Formel, Faktor-Slider und Aufschlüsselung machen den Preis nachvollziehbar. → F2
  - **H3:** Die Kombination aus Rechner und Verzeichnis ist nützlich genug, um sie zu verwenden. → F6
- **Abgrenzung [Optional]:** Nicht zum Umfang gehören ein Onlineshop mit Bezahlung, eine öffentliche Galerie oder ein Feed, Rechnungen und Buchhaltung, Arbeitszeit als eigene Grösse in der Formel (siehe [3.3](#33-decide)) sowie Serien und Kommissionsware für Keramik (Persona Sara, siehe [3.1](#31-understand--define)).

## 3. Vorgehen & Artefakte
Die Durchführung erfolgt phasenbasiert; dokumentiert die wichtigsten Ergebnisse je Phase.

| Woche | Phase | Wichtigste Ergebnisse |
|---|---|---|
| 8 | Ideenfindung | Thema «Preisrechner und Werkverzeichnis für selbständige Künstler:innen», Problem-Hypothese |
| 9 | Understand & Define, Sketch, Decide | 3 Proto-Personas, Crazy 8s mit Feedback, gewählte Variante, Happy-Path-Skizze, User Journey Map (SOLL) |
| 10 | Decide | Klickbares Referenz-Mockup in Figma (8 Screens), Designentscheide, Workflows |
| 11–13 | Prototype | SvelteKit-App mit MongoDB auf Netlify, danach Erweiterungen über Issues und Pull Requests ([Kap. 4](#4-erweiterungen-optional)) |
| 14 | Validate | Moderierter Usability-Test mit 2 Personen, Feedback Grid, Issue Map |
| nach 14 | Iteration | Tests, Befunde behoben, Wünsche aus der Evaluation umgesetzt und erneut getestet |

### 3.1 Understand & Define
- **Zielgruppenverständnis:** Ausgangspunkt war die Hypothese aus [Kapitel 1](#1-ausgangslage). Daraus entstanden drei **Proto-Personas**, die sich darin unterscheiden, was sie brauchen: Überblick und Konsistenz (Kia), Sicherheit beim Preis (Jonas) und saubere Kalkulation vieler kleiner Stücke (Sara). Die Angaben sind Annahmen und wurden als solche gekennzeichnet.

  | | **Kia, die junge Malerin** | **Jonas, der Einsteiger** | **Sara, die Keramikerin** |
  |---|---|---|---|
  | **Profil** | 22, Acryl und Öl, verkauft seit zwei Jahren rund 25 Werke pro Jahr, erledigt fast alles am Smartphone | 26, Illustrator, Abschluss an einer Kunstschule, erste eigene Ausstellung geplant | 35, eigenes Keramik-Label, viele kleine Serienstücke (Tassen, Schalen), rechnet gern |
  | **Umfeld** | Atelier zu Hause, 2–3 Ausstellungen pro Jahr, Anfragen über Instagram | Teilzeitjob, Co-Working-Atelier, verkauft online und an Kunstmärkten | Werkstatt mit Brennofen, Weihnachtsmärkte, Läden in Kommission |
  | **Ziele** | Konsistente Preise; jederzeit wissen, was verfügbar ist | Fairen Preis finden, den er begründen kann; sich nicht unter Wert verkaufen | Material- und Brennkosten sauber einrechnen; Serien als Gruppe verwalten |
  | **Aufgaben** | Werke dokumentieren, Ausstellung zusammenstellen, Verkäufe festhalten, Preisanfragen beantworten | Preise für die erste Ausstellung festlegen, Werke für den Onlineshop erfassen | Kosten pro Stück kalkulieren, Bestand vor Märkten prüfen, Kommissionsware verfolgen |
  | **Frustpunkte** | Werkliste in Excel veraltet; nennt bei Anfragen manchmal einen anderen Preis als an der Ausstellung | Weiss nicht, wie man Preise berechnet; vergleicht sich unsicher mit anderen auf Instagram | Kosten für Ton, Glasur und Strom gehen unter; unklar, welche Stücke in welchem Laden stehen |

  _[Falls du mit Künstler:innen gesprochen hast, hier ergänzen: mit wem (anonym), was du gefragt hast und was herauskam.]_
- **Wesentliche Erkenntnisse:**
  - Das Kernbedürfnis aller drei Personas ist ein **nachvollziehbarer** Preis, nicht nur eine Zahl. Daraus folgt: Formel, Faktor und Aufschlüsselung müssen sichtbar sein.
  - Kia und Jonas brauchen die App **unterwegs und spontan** (Anfrage auf Instagram, Gespräch an der Ausstellung). Daraus folgt: Smartphone zuerst und ein Rechner ohne Speichern.
  - **Konsistenz** entsteht erst durch den Vergleich mit eigenen früheren Werken. Daraus folgt: ähnliche Werke beim Berechnen anzeigen.
  - Saras Bedürfnisse (Serien, Kommission) gehen über ein Werkverzeichnis hinaus. Sie wurden als offene Frage festgehalten und **nicht in den Mindestumfang** aufgenommen.
  - Offen blieb, ob erfahrene Künstler:innen überhaupt einen Rechner brauchen oder nur das Verzeichnis. Dies wurde im Usability-Test mit der Frage F6 aufgenommen.

### 3.2 Sketch
- **Variantenüberblick:** Für das zentrale Feature «Preis für ein neues Werk berechnen» entstanden mit der Methode **Crazy 8s** acht Varianten. Mitstudierende und zusätzlich eine KI (gekennzeichnet, siehe [Kap. 6](#6-ki-deklaration)) haben mit Punkten bewertet und kommentiert.

  | Variante | Idee | Stärke | Schwäche |
  |---|---|---|---|
  | 1 Formular | Alle Angaben auf einer Seite | Schnell und vertraut | Ohne Live-Preis wirkt das Ergebnis wie eine Blackbox |
  | 2 Wizard | Schritt für Schritt geführt | Gibt Einsteiger:innen (Jonas) Sicherheit | Für viele Werke (Kia) zu langsam |
  | 3 Faktor-Slider | Künstlerfaktor als Schieberegler | Macht den abstrakten Faktor greifbar | Braucht Orientierung, welcher Wert typisch ist |
  | 4 Vergleich | Ähnliche eigene Werke mit Preis daneben | Löst das Kernproblem Konsistenz (Kia) | Leer, solange noch keine Werke erfasst sind |
  | 5 Preisspanne | Von–bis statt einem Preis | Hilft beim Verhandeln | Am Ende braucht es doch einen konkreten Preis |
  | 6 Kostenaufschlüsselung | Grösse und Material getrennt ausgewiesen | Material wird nicht vergessen (Sara) | Kann überladen wirken |
  | 7 Werkkarte zuerst | Mit Foto starten, Preis danach | Passt zum Smartphone-Alltag | Gute Fotos entstehen oft erst später |
  | 8 Preisbegründung | Text für Käufer:innen | Echter Mehrwert im Verkaufsgespräch | Für den Mindestumfang zu viel |
- **Skizzen:**

  **Crazy 8s** (von Hand, acht Varianten in acht Minuten):

  ![Crazy 8s: acht Varianten für «Preis für ein neues Werk berechnen»](docs/artefakte/crazy-8s.jpg)

  Die Varianten unterscheiden sich vor allem darin, **wann** der Preis entsteht (sofort im Formular, am Ende eines Wizards, nach dem Foto) und **woran** sich die Person orientiert (Slider, eigene frühere Werke, Preisspanne, Kostenpositionen). In den Skizzen reichte der Faktor noch von 1 bis 5, und Variante 6 enthielt die Arbeitszeit als eigene Kostenposition; beides wurde im Mockup geändert (siehe [3.3](#33-decide)).

  **Rückmeldungen der Mitstudierenden** (zwei Personen aus der Kleinklasse):
  - Formular: schnell und vertraut, alles auf einen Blick
  - Wizard: für Kia mit vielen Werken zu langsam; Schritte überspringbar machen
  - Faktor-Slider: macht den abstrakten Faktor greifbar und zeigt sofort die Wirkung
  - Vergleich: löst das Kernproblem der Konsistenz, wichtig für Kia

  **Ausgearbeitete Skizze des Happy Path** «Neues Werk erfassen und Preis festlegen» in vier Screens: 1 Verzeichnis → 2 Werk erfassen → 3 Preis berechnen → 4 Werkdetail. Sie war die Grundlage für das Mockup:

  ![Skizze Happy Path: Verzeichnis, Werk erfassen, Preis berechnen, Werkdetail](docs/artefakte/skizze-happy-path.jpg)

### 3.3 Decide
- **Gewählte Variante & Begründung:** Gewählt wurde eine **Kombination**: Das Formular (1) bildet die Basis, ergänzt durch den Faktor-Slider (3), den Vergleich mit eigenen Werken (4) und die Kostenaufschlüsselung (6).

  | Entscheidkriterium | Gewählte Kombination | Wizard (2) | Werkkarte zuerst (7) |
  |---|---|---|---|
  | Deckt die Bedürfnisse aller drei Personas ab | ja: Konsistenz (Kia), Nachvollziehbarkeit (Jonas), Kosten (Sara) | teilweise: vor allem Jonas | teilweise: vor allem Kia |
  | Tempo bei vielen Werken | schnell | langsam | mittel, Foto oft noch nicht da |
  | Preis nachvollziehbar | ja, live mit Aufschlüsselung | ja | nein |
  | Im Zeitrahmen mit SvelteKit umsetzbar | ja | ja | ja |

  Wie das Feedback die Entscheidung beeinflusst hat: «Ich habe mir durch das Feedback vorgenommen, alles möglichst einfach und überschaubar zu gestalten und möglichst für alle Nutzer anwendbar (Anfänger bis Profis).» Aus dem zusätzlichen KI-Feedback (gekennzeichnet, siehe [Kap. 6](#6-ki-deklaration)) übernommen wurden ein **Leerzustand** für neue Konten ohne Werke und eine **Orientierung am Slider** (3 = Einstieg, 15 = etabliert). Die Preisbegründung (8) und die Preisspanne (5) wurden bewusst nicht übernommen. Aus der User Journey Map kam der Entscheid, das Erfassen auf **zwei Schritte** aufzuteilen und nur Titel und Masse als Pflicht zu verlangen, um Abbrüche zu vermeiden. Die Arbeitszeit, die in den Skizzen und der User Journey Map noch vorkam, wurde im Mockup nicht übernommen; die Formel bleibt dadurch einfach und im Test prüfbar. Die Faktor-Skala reicht im Mockup von 3 bis 15 statt von 1 bis 5 wie in der Skizze, passend zur Formel (Breite + Höhe) × Faktor.
- **End-to-End-Ablauf:** User Journey Map (SOLL) für den Hauptworkflow «Neues Werk erfassen und Preis festlegen», Persona Jonas, Happy Flow:

  | | 1) Start & Aufruf | 2) Werk erfassen | 3) Preis berechnen | 4) Speichern & Präsentieren |
  |---|---|---|---|---|
  | **Ziel** | Neues Werk sofort festhalten | Alle wichtigen Angaben schnell erfassen | Fairen, begründbaren Preis finden | Werk mit Preis im Verzeichnis haben |
  | **Aktionen** | App öffnen → Werkverzeichnis → «+ Neues Werk» | Titel, Technik, Masse eingeben → Foto hochladen | Material ergänzen → Faktor wählen → Preis prüfen → übernehmen | Speichern → Erfolgsmeldung → Werk im Verzeichnis mit Status «verfügbar» |
  | **Touchpoints** | Startseite, Werkverzeichnis | Erfassungsformular | Preisrechner | Werkdetail, Verzeichnis |
  | **Emotion** (angestrebt) | Klarer Start | «Geht ja schnell» | Sicherheit | Stolz und Überblick |
  | **Risiko** | Button übersehen | Zu viele Pflichtfelder → Abbruch | Formel unverständlich → Misstrauen | Unklar, ob gespeichert wurde |
  | **Massnahme** | Gut sichtbarer Haupt-Button, auch im leeren Verzeichnis | Nur Titel und Masse Pflicht, Rest später | Aufschlüsselung und Vergleich mit eigenen Werken | Klare Erfolgsmeldung, Werk direkt sichtbar |

  Weitere Workflows: Werk bearbeiten, Werk als verkauft markieren, Verzeichnis filtern (verfügbar/verkauft).
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Klickbarer Prototyp für das iPhone 17 (402 × 874 px) mit 8 Screens; er startet im Leerzustand, wie bei einer neuen Nutzerin.

  _[Export der 8 Figma-Screens einfügen: `docs/mockup/01-werke.png` bis `08-einstellungen.png`]_

  | Screen | Inhalt | Verknüpfungen |
  |---|---|---|
  | 01 Werke | Titel mit Anzahl, Filter (Alle, Verfügbar, Verkauft), Raster mit Werkkarten | Karte → 05, Navigation |
  | 02 Werke (leer) | Leerzustand mit kurzer Erklärung und Button «Erstes Werk erfassen» | Button → 03 |
  | 03 Werk erfassen | Schritt 1 von 2: Foto (optional), Titel, Technik, Breite, Höhe, Jahr | «Weiter zum Preis» → 04 |
  | 04 Preis berechnen | Schritt 2 von 2: empfohlener Preis, Künstlerfaktor (Slider), Material, Aufschlüsselung, ähnliche Werke | «Preis übernehmen und speichern» → 05 |
  | 05 Werkdetail | Bestätigung «Werk gespeichert», Bild, Angaben, Preis, Status | «Als verkauft» → 06, «Bearbeiten» → 03 |
  | 06 Dialog Verkauf | Abgedunkelter Hintergrund, Dialog mit Verkaufsdatum | «Bestätigen» → 01, «Abbrechen» → 05 |
  | 07 Schnellrechner | Preisberechnung ohne Speichern | Navigation |
  | 08 Einstellungen | Standardfaktor, Währung, Rundung, Erklärung der Formel | Navigation |

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
Beschreibt die Gestaltung und Interaktion.
> **Hinweis:** Hier wird der **Prototyp** beschrieben, nicht das **Mockup**.
- **Informationsarchitektur:** Drei gleichwertige Hauptbereiche sind jederzeit über die Navigation am unteren Rand erreichbar: **Werke**, **Rechner** und **Einstellungen**. Werkdetail, Erfassen und Bearbeiten sind Unterseiten von «Werke» mit einem Zurück-Pfeil. Anmelden und Registrieren liegen vor dem geschützten Bereich.

  ```mermaid
  flowchart TB
    subgraph oeffentlich [Öffentlich]
      Login[Anmelden] --- Reg[Registrieren]
    end
    subgraph nav [Navigation unten]
      W[Werke<br/>Filter: Alle · Verfügbar · Reserviert · Verkauft · Geplant]
      R[Rechner]
      E[Einstellungen<br/>Preise · Darstellung · Sprache · Konto]
    end
    Login --> W
    W --> N[Neues Werk<br/>Schritt 1 → Schritt 2] --> D[Werkdetail]
    W --> D --> B[Bearbeiten<br/>Schritt 1 → Schritt 2]
    R -.->|Als Werk erfassen / als geplant speichern| N
  ```
- **User Interface Design:** Screenshots der fertigen App (hell, Handy). Weitere Ansichten: Dunkelmodus und Englisch in [4.1.3](#413-dunkelmodus) und [4.1.4](#414-sprache-deutsch--englisch), Übersicht aller Bildschirme hell und dunkel im [Testbericht](docs/tests/testbericht.md#6-uiux-tests).

  | Anmelden | Leerzustand | Werke | Neues Werk: Fehler |
  |---|---|---|---|
  | ![Anmelden](docs/screenshots/app-01-login.png) | ![Leerzustand](docs/screenshots/app-02-leer.png) | ![Werke](docs/screenshots/app-03-werke.png) | ![Validierung](docs/screenshots/app-04-neu-validierung.png) |
  | Anmelden mit E-Mail und Passwort; Sprache oben rechts umschaltbar. | Ein neues Konto zeigt eine Erklärung, den Haupt-Button und «Beispieldaten laden». | Raster mit Bild, Masse, Preis und Status; Filter mit Anzahl; «+ Neu» oben rechts. | Schritt 1 prüft sofort: Fehler stehen direkt unter dem Feld, rot umrandet. |

  | Preis berechnen | Werkdetail | Verkauf bestätigen | Nach dem Verkauf |
  |---|---|---|---|
  | ![Preis](docs/screenshots/app-05-preis.png) | ![Detail](docs/screenshots/app-06-detail.png) | ![Dialog](docs/screenshots/app-07-dialog-verkauf.png) | ![Rückgängig](docs/screenshots/app-08-rueckgaengig.png) |
  | Schritt 2: Preis live, Faktor-Slider mit Orientierung, Aufschlüsselung und ähnliche eigene Werke. | Bild, Angaben, Preis, Beschreibung; Aktionen je nach Status. | Dialog mit Verkaufsdatum; ändert den Status erst nach Bestätigen. | Meldung mit «Rückgängig»; Filterzahlen sind sofort aktualisiert. |

  | Schnellrechner | Einstellungen |
  |---|---|
  | ![Rechner](docs/screenshots/app-09-rechner.png) | ![Einstellungen](docs/screenshots/app-10-einstellungen.png) |
  | Preis schätzen ohne Speichern, mit Versand; Übernahme als Werk oder geplantes Werk. | Standardfaktor, Währung, Rundung mit Erklärung der Formel; darunter Darstellung, Sprache und Konto. |
- **Designentscheidungen:**
  - **Smartphone zuerst, aber responsiv:** Die Personas fragen sich den Preis spontan unterwegs. Die App ist für 402 px Breite gestaltet und funktioniert auch am Laptop (geprüft in Handy- und Desktop-Grösse, [Testbericht](docs/tests/testbericht.md)).
  - **Navigation unten statt Hamburger-Menü:** Mit dem Daumen erreichbar, zeigt jederzeit den aktuellen Bereich; der oft gebrauchte Rechner ist nicht versteckt.
  - **Erfassen in zwei Schritten, wenig Pflichtfelder:** Abgeleitet aus dem Risiko «Abbruch» der User Journey Map. Schritt 1 wird schon im Browser geprüft, bevor Schritt 2 erscheint; der Server prüft alles noch einmal.
  - **Preis nachvollziehbar statt Blackbox:** Live-Berechnung, Slider mit Stufen (Einstieg, Fortgeschritten, Etabliert), ein kurzer Hinweis, wofür der Faktor steht (nach dem Usability-Test ergänzt), Aufschlüsselung und ähnliche eigene Werke. Der Preis wird zusätzlich auf dem Server berechnet, damit er nicht manipuliert werden kann.
  - **Rückmeldung und Bestätigung:** Erfolgsmeldungen nach jeder Aktion, Bestätigungsdialoge für Verkauf und Löschen; nach dem Verkauf ein «Rückgängig» direkt in der Meldung (aus der Evaluation, [3.5](#35-validate)).
  - **Ruhige Gestaltung:** Weisser Hintergrund, eine Akzentfarbe (Blau `#1F5FAD`) für Hauptaktionen, Status farbig markiert; die Kunstwerke stehen im Vordergrund. Schrift Inter, Rand 20 px, Felder 48 px, Buttons 52 px, Tippflächen mindestens 44 px.
  - **Abweichungen vom Mockup:** Foto-Upload, Login, Dunkelmodus und Sprache kamen als Erweiterungen dazu ([Kap. 4](#4-erweiterungen-optional)). Nach der Evaluation kamen die Status «reserviert» und «geplant», Beschreibung, Versand, Beispielbilder, «Rückgängig» und der Hinweis beim Künstlerfaktor dazu ([4.1.5](#415-wünsche-aus-dem-usability-test)). Die Filter-Chips umbrechen auf zwei Zeilen, wenn alle fünf Status vorkommen.

#### 3.4.2. Umsetzung (Technik)
Fasst die technische Realisierung zusammen.
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe) mit Svelte 5 (Runes) und JavaScript mit JSDoc-Typen. Weitere Bibliotheken: offizieller MongoDB-Treiber `mongodb` (Datenbank MongoDB Atlas), `@sveltejs/adapter-netlify` (Deployment), `@fontsource-variable/inter` (Schrift). Nur für Entwicklung und Tests: Vitest, Playwright, axe-core, svelte-check, Prettier.
- **Tooling:** Visual Studio Code, Git und GitHub (Issues, Pull Requests, GitHub Actions), MongoDB Atlas und MongoDB Compass (Daten ansehen), Netlify (Hosting, Deploy Previews), Figma (Mockup). Den Einsatz von KI beschreibt [Kapitel 6](#6-ki-deklaration).
- **Vorgehen bei der Implementierung:** Die Umsetzung erfolgte in kleinen, überprüfbaren Schritten:
  1. **Grundversion (Übung 11):** Datenmodell und Preisformel als reine, getestete Funktionen, danach die Seiten nach dem Mockup; ein Agent setzte die Schritte um, ich prüfte jeden Zwischenstand im Browser und gab Rückmeldungen.
  2. **Deployment früh:** MongoDB Atlas und Netlify früh eingerichtet, damit immer eine online erreichbare Version existierte.
  3. **Erweiterungen über Issues:** Jede Erweiterung bekam ein Issue mit Akzeptanzkriterien, einen eigenen Branch und einen Pull Request, der erst nach grüner CI übernommen wurde ([4.2.1](#421-issue-management-pull-requests-und-ci)).
  4. **Evaluation und Iteration:** Am Testtag fiel ein Datenbankfehler auf (500-Fehler), der mit robuster Fehlerbehandlung behoben wurde (PR #14). Nach dem Usability-Test folgten Tests auf allen Ebenen, das Beheben der Befunde und die Wünsche der Testpersonen (PR #16, #18, #20).

  Die Aufgabenteilung zwischen mir und der KI beschreibt [Kapitel 6](#6-ki-deklaration).
- **Struktur & Komponenten:**

  | Route | Zweck |
  |---|---|
  | `/` | Werkübersicht mit Filtern, Leerzustand, Beispieldaten |
  | `/werke/neu`, `/werke/[id]/bearbeiten` | Erfassen bzw. Bearbeiten in zwei Schritten (gemeinsame Komponente `WerkFormular`) |
  | `/werke/[id]` | Werkdetail mit Status-Aktionen (verkaufen, reservieren, fertig, rückgängig, löschen) |
  | `/rechner` | Schnellrechner ohne Speichern |
  | `/einstellungen` | Preis-Standardwerte, Darstellung, Sprache, Konto |
  | `/login`, `/registrieren`, `/abmelden`, `/sprache` | Konto und Sprache |
  | `/bilder/[id]` | Liefert Fotos aus, nur an die Besitzerin |

  - **Daten laden und ändern:** `+page.server.js` mit `load` und Form Actions; Formulare funktionieren mit `use:enhance` ohne Neuladen und auch ohne JavaScript.
  - **State:** Lokal in den Komponenten mit `$state` und `$derived` (z. B. Live-Preis). Keine globalen Stores; Sprache und Benutzer kommen aus den Layout-Daten.
  - **Logik getrennt von der Oberfläche:** Preis ([`src/lib/preis.js`](src/lib/preis.js)), Validierung ([`src/lib/validierung.js`](src/lib/validierung.js)) und Übersetzungen ([`src/lib/i18n/`](src/lib/i18n)) sind reine Funktionen und werden im Browser und auf dem Server gleich verwendet.
  - **Wichtige Komponenten** ([`src/lib/components/`](src/lib/components)): `WerkFormular`, `FaktorSlider`, `Aufschluesselung`, `PreisKarte`, `WerkKarte`, `WerkBild`, `StatusBadge`, `Dialog`, `FotoAuswahl`, `Feld`, `Meldung`, `BottomNav`, `Kopf`.
  - **Server-Hook** ([`src/hooks.server.js`](src/hooks.server.js)): Sitzung prüfen, geschützte Seiten nur angemeldet, Sprache und Darstellung setzen, Sicherheits-Header.
- **Daten & Schnittstellen:** Die Daten liegen in **MongoDB Atlas** (Datenbank `werkverzeichnis`). Zugriff nur über die Module in [`src/lib/server/`](src/lib/server); jede Abfrage filtert nach der angemeldeten Person (`userId`).

  | Collection | Inhalt | Wichtige Felder |
  |---|---|---|
  | `werke` | Werke | `userId`, `titel`, `technik`, `breite`, `hoehe`, `jahr`, `faktor`, `material`, `versand`, `beschreibung`, `preis`, `status`, `verkauftAm`, `bildId`, `erstelltAm` |
  | `einstellungen` | Standardwerte pro Person | `_id` = `userId`, `standardfaktor`, `waehrung`, `rundung` |
  | `benutzer` | Konten | `name`, `email` (eindeutig), `passwortHash` (scrypt) |
  | `sessions` | Anmeldungen | `_id` = Hash des Tokens, `userId`, `ablauf` (läuft automatisch ab) |
  | `bilder` | Fotos (im Browser verkleinert) | `userId`, `typ`, `daten` |
  | `fehlversuche` | Login-Bremse | Zähler pro E-Mail und IP, `ablauf` |

  Es gibt keine externen APIs. Seiten laden Daten über `load`, Änderungen laufen über Form Actions, Fotos über den Endpunkt `/bilder/[id]`. Im Dev-Modus ohne Datenbank verwendet die App einen In-Memory-Speicher ([`src/lib/server/db.js`](src/lib/server/db.js)).
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Netlify baut jeden Merge in `main` automatisch und erstellt pro Pull Request eine Deploy Preview. Der Connection String `MONGODB_URI` liegt nur in den Netlify-Umgebungsvariablen, nicht im Repository.
- **Besondere Entscheidungen:**
  - **Preis auf dem Server berechnen:** Der Browser zeigt den Preis live, gespeichert wird aber die Berechnung des Servers. So lässt sich kein falscher Preis einschleusen.
  - **Fotos in MongoDB statt bei einem Bilddienst:** Keine weitere Plattform und keine weiteren Zugangsdaten. Trade-off: Fotos werden im Browser auf höchstens 1600 px verkleinert, damit sie klein bleiben.
  - **Eigenes Login statt Fremddienst:** Passwort-Hashing mit scrypt, Sitzungen in der Datenbank. Mehr Eigenverantwortung, dafür keine Abhängigkeit; abgesichert durch Penetrationstests ([Testbericht](docs/tests/testbericht.md#7-penetrationstest)).
  - **Eigene Übersetzung statt Bibliothek:** Zwei Wörterbücher und eine kleine Funktion `t()` reichen für zwei Sprachen und sind vollständig getestet.
  - **Vereinfachungen:** Keine Arbeitszeit in der Formel, keine Serien, keine E-Mail-Bestätigung bei der Registrierung, kein Passwort-Reset.

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** Separat deployt; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge). Getestet wurde der Stand von Commit [`99c0ec0`](https://github.com/Atheed03/PT_werkverzeichnis/commit/99c0ec0) (Merge #14) mit Login, Foto, Dunkelmodus und Sprache, aber noch ohne die Änderungen aus dieser Evaluation.
- **Ziele der Prüfung:** Geprüft wurden die Annahmen H1–H3 aus [Kapitel 2](#2-lösungsidee):

  | Nr. | Fragestellung | Aufgabe | Erfolgreich, wenn … |
  |---|---|---|---|
  | F1 | Finden Nutzer:innen ohne Hilfe den Weg, ein neues Bild festzuhalten und einen Preis zu bestimmen? | A1 | «Abendrot» gespeichert, Preis CHF 980 |
  | F2 | Verstehen sie, wie der Preis zustande kommt und was der Künstlerfaktor bewirkt? | A1 + Nachfrage | Faktor und Aufschlüsselung sinngemäss richtig erklärt |
  | F3 | Wird der Verkauf eines Bildes gefunden? | A2 | «Stille Stunde» hat den Status «Verkauft» |
  | F4 | Wird der Schnellrechner gefunden, ohne ein Bild anzulegen? | A3 | CHF 650 genannt, kein Bild gespeichert |
  | F5 | Finden sie heraus, welche Bilder noch verfügbar sind? | A4 | Morgenlicht, Fragment III und Abendrot genannt |
  | F6 | Ist die App nützlich (Proof of Value)? | Abschlussinterview | Testperson würde den Preis verwenden oder die App nutzen |
  | Z | Wird die Darstellung gefunden? | Zusatz | Darstellung steht auf «Dunkel» |
- **Vorgehen:** Moderierter Test vor Ort in der Kleinklasse am 16.12.2026, Methode «lautes Denken». Pro Person 10 Minuten: Einführung, vier Aufgaben und eine Zusatzaufgabe, Abschlussinterview. Jede Testperson hatte ein eigenes Testkonto mit denselben vier Beispielwerken, damit die Ergebnisse vergleichbar sind. Die Testleitung half erst nach 30 Sekunden Stillstand. Direkt danach wurden die Beobachtungen in einem Feedback Grid festgehalten, in einer Issue Map den Arbeitsschritten zugeordnet und nach dem Schweregrad von Nielsen (0–4) bewertet.
- **Stichprobe:** 2 Testpersonen (TP1, TP2), Mitstudierende aus der Kleinklasse, beide ohne künstlerische Tätigkeit und ohne Erfahrung mit ähnlichen Tools. TP1 testete am Laptop, TP2 am Handy; damit wurden beide Bildschirmgrössen geprüft, für die die App gestaltet ist. Weil beide nicht zur Zielgruppe gehören, hat zusätzlich eine **Malerin** aus meinem persönlichen Umfeld (**TP3**, Familie) die App am Handy frei ausprobiert, ohne vorgegebene Aufgaben. Ihre Rückmeldungen sind qualitativ und nicht direkt mit TP1 und TP2 vergleichbar; wegen der Nähe zu mir sind eher wohlwollende Antworten zu erwarten. Aussagen zur Nützlichkeit für Künstler:innen sind deshalb nur eingeschränkt möglich.
- **Aufgaben/Szenarien:** Ausgangslage: «Sie sind Malerin oder Maler und verkaufen Ihre Bilder an Märkten, in kleinen Ausstellungen und über Instagram. Seit kurzem verwenden Sie diese App für Ihre Bilder. Ihr Konto ist bereits eingerichtet, und vier ältere Bilder sind schon drin.» Die Aufgaben nennen bewusst keine Begriffe aus der App.
  - **A1:** Sie haben heute ein neues Bild fertig gemalt: «Abendrot», Acryl, 50 cm breit und 70 cm hoch, entstanden 2026. Für den Rahmen haben Sie 80 Franken bezahlt. Sie möchten das Bild in der App festhalten und dabei einen passenden Verkaufspreis bestimmen.
  - **A2:** An Ihrem Marktstand hat heute jemand das Bild «Stille Stunde» gekauft. Sie möchten das in der App festhalten.
  - **A3:** Eine Kundin fragt Sie auf Instagram, was ein Bild im Format 40 × 40 cm mit Rahmen etwa kosten würde. Den Rahmen würden Sie für 50 Franken kaufen. Das Bild gibt es noch nicht. Sie möchten der Kundin einen Preis nennen. Welchen Preis nennen Sie?
  - **A4:** Eine Galerie möchte wissen, welche Ihrer Bilder Sie im Moment noch abgeben könnten. Finden Sie heraus, welche das sind.
  - **Zusatz:** Sie arbeiten oft abends im Atelier, und der helle Bildschirm blendet. Sie möchten die App für dunkle Umgebungen angenehmer einstellen.
- **Kennzahlen & Beobachtungen:**

  | Aufgabe | TP1 | TP2 | Erfolgsquote |
  |---|---|---|---|
  | A1 Neues Bild mit Preis | selbständig | selbständig | 2/2 |
  | A2 Verkauf festhalten | selbständig | selbständig | 2/2 |
  | A3 Preis für Kundin | selbständig | selbständig | 2/2 |
  | A4 Verfügbare Bilder | selbständig | selbständig | 2/2 |
  | Z Dunkelmodus | selbständig | selbständig | 2/2 |
  | **Total** | | | **10/10 (100 %)** |

  _[Zeiten und SEQ-Werte (1–7) pro Aufgabe ergänzen, falls notiert; sonst diesen Hinweis löschen: Zeit und SEQ wurden nicht erfasst.]_

  Qualitative Befunde:
  - **Positiv:** Beide fanden die Abläufe verständlich und die App übersichtlich (TP2), «handlich» und «inhaltlich einfach» (TP1). Filter und Dunkelmodus wurden «klar und schnell» gefunden; Hell/Dunkel «super», Deutsch/Englisch «top» (TP1).
  - **Hindernis 1 (TP1):** Die Beispielwerke hatten nur Platzhalter statt Bilder. Als Nicht-Künstler war TP1 am Anfang verwirrt; ein neues Konto ist zudem leer.
  - **Hindernis 2 (TP2):** TP2 wollte einen Verkauf rückgängig machen und meinte, das gehe nicht. Die Funktion «Wieder verfügbar» gab es, sie lag aber auf der Detailseite, während die App nach dem Verkauf zur Übersicht springt.
  - **Wünsche:** Beschreibung bzw. Geschichte zum Werk, Status «reserviert», geplante Werke und Aufträge speichern (TP2); US-Dollar und Versandkosten (TP1); langfristig ein Feed mit Werken anderer Künstler:innen (TP2).
  - **Zielgruppe (TP3, Malerin):** Sie fand die App gut, weil sie damit eine Übersicht über ihre Werke hat. Ihr Wunsch: ein Portfolio, in dem Kund:innen ein Bild anwählen können; sie bekommt dann in der App eine Benachrichtigung, dass jemand an dem Bild interessiert ist.
  - **F2 (Preis verstanden?):** Beide erklärten den Preis als Zusammenspiel von **Grösse, Material und Aufwand**. Grösse und Material haben sie damit richtig erkannt. Den Künstlerfaktor beschrieben beide als «Aufwand»; im Modell steht er aber für Erfahrung und Bekanntheit (3 = Einstieg bis 15 = etabliert). Auch TP3 verstand den Faktor zuerst nicht. Nach einer kurzen Erklärung meinte sie, sie könne ihn dann Schritt für Schritt erhöhen, genau so ist er gedacht. Bei keiner der drei Personen kam die Bedeutung des Faktors also von selbst an (Issue I9).
  - **F6 (nützlich?):** Beide sind keine Künstler:innen, sagten aber, dass sie die App verwenden würden, wenn sie es wären. TP3 aus der Zielgruppe fand die App nützlich, weil sie damit eine Übersicht über ihre Werke hat.
- **Nachweise:**
  - [Testplan und anonymisiertes Protokoll](docs/usability/protokoll.md): Aufgaben, Erfolgskriterien, Protokoll pro Testperson, Feedback Grid
  - Issue Map ([PNG](docs/usability/issue-map.png), [SVG](docs/usability/issue-map.svg)):

    ![Issue Map](docs/usability/issue-map.png)
  - Abgeleitete Issues und ihre Umsetzung: [#17](https://github.com/Atheed03/PT_werkverzeichnis/issues/17), [#19](https://github.com/Atheed03/PT_werkverzeichnis/issues/19), Pull Requests [#18](https://github.com/Atheed03/PT_werkverzeichnis/pull/18) und [#20](https://github.com/Atheed03/PT_werkverzeichnis/pull/20)
- **Zusammenfassung der Resultate:** Beide Testpersonen lösten alle Aufgaben selbständig (10 von 10). Die Kernabläufe Erfassen, Verkaufen, Schätzen und Filtern sind damit ohne Hilfe bedienbar (H1 bestätigt). Grösse und Material als Teile des Preises wurden verstanden, die Bedeutung des Künstlerfaktors von keiner der drei Personen (H2 nur teilweise bestätigt; seither erklärt ein Hinweis beim Regler den Faktor, I9). TP1 und TP2 würden die App als Künstler:in verwenden, und die Malerin TP3 fand sie wegen der Übersicht über ihre Werke gut. H3 ist damit vorläufig bestätigt, mit Vorbehalt wegen der kleinen und teils nahestehenden Stichprobe. Hindernisse beim Bedienen gab es zwei: leere bzw. bildlose Beispielwerke beim Einstieg und ein schwer auffindbares «Rückgängig» nach dem Verkauf. Die übrigen Rückmeldungen sind Wünsche, die zeigen, wie Künstler:innen tatsächlich arbeiten: Werke werden reserviert, bestellt, beschrieben und verschickt.
- **Abgeleitete Verbesserungen:** Bewertet nach Schweregrad (Nielsen: 0 kein Problem, 1 kosmetisch, 2 klein, 3 gross, 4 Katastrophe; Wünsche ohne Schweregrad) und priorisiert nach Nutzen für die Zielgruppe und Aufwand.

  | Nr. | Issue | TP | Schweregrad | Priorität | Begründung | Umsetzung |
  |---|---|---|---|---|---|---|
  | I1 | Verkauf scheinbar nicht rückgängig zu machen | TP2 | 3 | hoch | Fehler beim Verkauf sind häufig (falsches Werk angetippt) und sollen sofort korrigierbar sein. | ✓ «Rückgängig» in der Meldung, [4.1.5](#415-wünsche-aus-dem-usability-test) |
  | I2 | Platzhalter statt Bilder, neues Konto leer | TP1 | 2 | hoch | Erster Eindruck; wer die App ausprobiert, versteht ohne Bilder den Zweck nicht. | ✓ Beispielwerke mit eigenen Bildern |
  | I3 | Nur zwei Status, «reserviert» fehlt | TP2 | Wunsch | mittel | Reservationen sind im Kunstverkauf üblich (Galerie, Kundin überlegt). | ✓ Status «reserviert» |
  | I4 | Geplante Werke und Aufträge nicht speicherbar | TP2 | Wunsch | mittel | Aufträge entstehen oft aus einer Preisanfrage im Rechner. | ✓ Status «geplant», aus dem Rechner speicherbar |
  | I5 | Keine Beschreibung zum Werk | TP2 | Wunsch | mittel | Die Geschichte hilft im Verkaufsgespräch und bei Ausstellungen. | ✓ Feld «Beschreibung» |
  | I6 | Nur CHF und EUR | TP1 | Wunsch | niedrig | Für internationale Kundschaft; geringer Aufwand. | ✓ USD |
  | I7 | Versandkosten fehlen | TP1 | Wunsch | niedrig | Online-Verkäufe werden verschickt. | ✓ Feld «Versand», Preis mit Versand |
  | I9 | Künstlerfaktor als «Aufwand» verstanden bzw. erst nach Erklärung klar | TP1–TP3 | 2 | hoch | Betrifft alle drei, auch die Malerin aus der Zielgruppe. Wer den Faktor nach dem Aufwand pro Bild wählt statt nach der eigenen Erfahrung, bekommt uneinheitliche Preise; genau das soll die App verhindern. | ✓ Hinweis unter dem Regler, [4.1.5](#415-wünsche-aus-dem-usability-test) |
  | I8 | Feed mit Werken anderer | TP2 | Wunsch | niedrig | Macht aus dem privaten Verzeichnis eine öffentliche Plattform (Datenschutz, Moderation). | ✗ bewusst nicht, siehe 4.1.5 |
  | I10 | Portfolio für Kund:innen mit Benachrichtigung bei Interesse | TP3 | Wunsch | mittel | Zweiter Wunsch nach einem öffentlichen Teil (vgl. I8), diesmal aus der Zielgruppe und direkt auf den Verkauf ausgerichtet. Braucht öffentliche Seiten, Kontaktdaten von Kund:innen und Benachrichtigungen. | ✗ nicht in diesem Projekt, als nächster Ausbau vorgemerkt |

  _[Schweregrad und Priorität prüfen und bei Bedarf anpassen; danach diesen Hinweis löschen.]_

  Alle umgesetzten Verbesserungen sind automatisch getestet (E2E-Abläufe A2b und TP1/TP2 im [Testbericht](docs/tests/testbericht.md#4-end-to-end-tests)) und in [4.1.5](#415-wünsche-aus-dem-usability-test) nach dem Schema von Kapitel 4 dokumentiert. **Als Nächstes** wären sinnvoll: (1) ein Test mit mehreren Künstler:innen und denselben Aufgaben, um zu prüfen, ob der neue Hinweis den Künstlerfaktor verständlich macht (F2), und um den Nutzen breiter abzustützen (F6); (2) ein öffentliches Portfolio pro Person, in dem Kund:innen Interesse an einem Werk melden können (TP3, I10); (3) eine Werkliste der verfügbaren Werke als PDF für Galerien (Szenario A4); (4) Serien und Kommissionsware für Keramik (Persona Sara).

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
- **Beschreibung & Nutzen:** Die beiden Testpersonen vom 16.12. haben alle Aufgaben gelöst, aber konkrete Wünsche geäussert. Sieben davon sind umgesetzt: Verkauf rückgängig machen, Beispielwerke mit Bildern, Beschreibung pro Werk, Status «reserviert», geplante Werke und Aufträge, Währung USD und Versandkosten. Dazu kommt ein Hinweis beim Künstlerfaktor, weil keine der drei Testpersonen den Faktor von selbst richtig verstanden hat. Damit bildet die App den Alltag von Künstler:innen besser ab: Werke werden zuerst geplant oder bestellt, dann reserviert, verkauft und verschickt.
- **Abgrenzung zum Mindestumfang:** Gefordert ist die Evaluation. Das Umsetzen der Ergebnisse und das erneute Testen gehen darüber hinaus.
- **Umsetzung:**
  - Status-Ablauf geplant → verfügbar → reserviert → verkauft; erlaubte Wechsel werden im Server geprüft ([`src/routes/werke/[id]/+page.server.js`](src/routes/werke/[id]/+page.server.js)).
  - «Rückgängig» direkt in der Meldung nach dem Verkauf, stellt den Status davor wieder her. Meldungen kommen über ein kurzlebiges Cookie statt über die URL ([`src/lib/server/meldung.js`](src/lib/server/meldung.js)).
  - Neue Felder Beschreibung (bis 1000 Zeichen) und Versand; der Versand wird zum «Preis mit Versand» addiert, aber nicht gerundet ([`src/lib/preis.js`](src/lib/preis.js), [`src/lib/validierung.js`](src/lib/validierung.js)).
  - Im Schnellrechner «Als geplantes Werk speichern», im Formular Auswahl «Fertig» oder «Geplant / Auftrag».
  - Fünf Beispielwerke mit eigens gemalten Bildern (keine fremden Bildrechte).
  - Hinweis unter dem Faktor-Regler im Rechner, in Schritt 2 und in den Einstellungen: wofür der Faktor steht und dass man ihn Schritt für Schritt erhöht. Er ist per `aria-describedby` mit dem Regler verknüpft, damit Screenreader ihn vorlesen ([`src/lib/components/FaktorSlider.svelte`](src/lib/components/FaktorSlider.svelte)); Issue [#24](https://github.com/Atheed03/PT_werkverzeichnis/issues/24).
  - Nicht umgesetzt: ein öffentlicher Feed wie bei Instagram (TP2). Das Werkverzeichnis ist bewusst privat, ein Feed wäre ein eigenes Produkt mit Freigaben, Moderation und Datenschutz. Als nächster Schritt denkbar: eine öffentliche, schreibgeschützte Werkliste pro Person, die man gezielt teilt. Daran schliesst der Wunsch von TP3 an, dass Kund:innen dort Interesse an einem Bild melden können und sie in der App benachrichtigt wird (I10).
  - PR [#20](https://github.com/Atheed03/PT_werkverzeichnis/pull/20), Issue [#19](https://github.com/Atheed03/PT_werkverzeichnis/issues/19); «Rückgängig» und Beispielbilder in PR [#18](https://github.com/Atheed03/PT_werkverzeichnis/pull/18).
- **Nachweise:**

  | Rückgängig nach dem Verkauf | Reserviert | Geplanter Auftrag | Rechner mit Versand |
  |---|---|---|---|
  | ![Rückgängig](docs/screenshots/feedback-rueckgaengig.png) | ![Reserviert](docs/screenshots/feedback-reserviert.png) | ![Geplant](docs/screenshots/feedback-geplant.png) | ![Versand](docs/screenshots/feedback-rechner-versand.png) |

  Tests: E2E-Abläufe TP1/TP2 und der Hinweis beim Faktor (TP1–TP3) in [`tests/e2e/aufgaben.spec.js`](tests/e2e/aufgaben.spec.js), Status-Wechsel und Grenzwerte in [`tests/blackbox/eingaben.spec.js`](tests/blackbox/eingaben.spec.js), Übersicht im [Testbericht](docs/tests/testbericht.md#wünsche-aus-dem-usability-test-pr-20).
- **Bezug zur Evaluation:** Ja. Jeder Punkt geht auf eine Beobachtung oder einen Wunsch aus dem Usability-Test zurück (siehe [3.5](#35-validate)).

### 4.2 Weitere Erweiterungen
Hierzu gehören beispielsweise zusätzliche Methoden, Planungs- und Analyseartefakte, Verbesserungen der Projektorganisation oder Anpassungen eines KI-Agenten-Workflows.

#### 4.2.1 Issue-Management, Pull Requests und CI
- **Beschreibung & Nutzen:** Jede Erweiterung wurde als GitHub-Issue mit Aufgaben und Akzeptanzkriterien geplant, in einem eigenen Branch umgesetzt und über einen Pull Request in `main` übernommen. Eine GitHub Action prüft jeden Push und Pull Request automatisch. Fehler fallen so vor dem Deploy auf, und jede Änderung ist nachvollziehbar.
- **Abgrenzung zum Mindestumfang:** Gefordert ist ein GitHub-Repository. Issues, Meilenstein, Labels, Pull Requests mit Vorlage und automatische Prüfung gehen darüber hinaus.
- **Umsetzung:**
  - Issues [#1–#7, #15, #17, #19](https://github.com/Atheed03/PT_werkverzeichnis/issues?q=is%3Aissue) mit Labels (`feature`, `bug`, `organisation`, `evaluation`, `accessibility`, `dokumentation`) und Meilenstein «Finale Abgabe».
  - Branches `feature/…`, `fix/…`, `chore/…`, `docs/…`; Pull Requests [#8–#14, #16, #18, #20](https://github.com/Atheed03/PT_werkverzeichnis/pulls?q=is%3Apr) mit `Closes #…`.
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

**KI wurde im gesamten Projekt in grossem Umfang eingesetzt**, vor allem als Agent für die Implementierung (Agentic Coding). Das laufende Protokoll mit Datum, Auftrag, Ergebnis und Prüfung je Arbeitsschritt steht in [`docs/ki-einsatz.md`](docs/ki-einsatz.md).

### 6.1 KI-Tools
- **Eingesetzte Tools**:
  - **Claude** (Anthropic) in claude.ai, Modell Claude Opus 5.5, in einem eigenen Projekt «Prototyping». Eingesetzt als **Chat** (Woche 8–10) und als **Agent** mit Shell, Dateizugriff, Git/GitHub und Browser-Tests (ab Woche 11).
  - **GitHub Copilot** in VS Code: über [`.github/copilot-instructions.md`](.github/copilot-instructions.md), Prompt-Dateien und MCP-Server vorbereitet ([4.2.2](#422-ki-agenten-workflow-im-repository-agentsmd-prompt-dateien-mcp)). _[Angeben, ob und wofür Copilot tatsächlich genutzt wurde, sonst «vorbereitet, nicht genutzt».]_
  - Figma wurde ohne KI-Funktionen verwendet.
- **Zweck & Umfang**:

  | Bereich | KI-Anteil | Was die KI gemacht hat |
  |---|---|---|
  | Personas, User Journey Map (Woche 9) | gross | Entwürfe nach meinen Vorgaben; als Entwurf gekennzeichnet und von mir geprüft |
  | Crazy 8s (Woche 9) | klein | Zusätzliches Feedback zu meinen Skizzen, als KI-Feedback gekennzeichnet; die Skizzen selbst sind von Hand |
  | Mockup (Woche 10) | mittel | Schritt-für-Schritt-Anleitungen für Figma, Texte der Designentscheide; die Screens habe ich selbst in Figma gebaut |
  | Code der App | sehr gross | Der Agent hat praktisch den gesamten Code geschrieben: Seiten, Komponenten, Datenzugriff, Login, Fotos, Sprache, Darstellung |
  | Tests | sehr gross | Alle automatisierten Tests, Testbericht und Bewertung |
  | Usability-Test | mittel | Testplan, Aufgaben und Protokollvorlage; Übertrag meiner Notizen in Feedback Grid und Issue Map |
  | Projektorganisation | gross | Issues, Branches, Pull Requests, CI-Konfiguration, AGENTS.md |
  | Dokumentation | gross | Entwürfe dieser README und des KI-Protokolls aus meinen Unterlagen |
  | Beispielbilder | vollständig | Mit Python-Skripten erzeugt ([`scripts/beispielbilder/`](scripts/beispielbilder)), keine fremden Bilder |
- **Eigene Leistung (Abgrenzung):**
  - Thema, Problem und Zielgruppe gewählt; alle inhaltlichen Entscheide getroffen: gewählte Variante, Umfang, welche Erweiterungen und welche Wünsche aus der Evaluation umgesetzt werden.
  - Crazy 8s und Handskizze gezeichnet, Feedback der Mitstudierenden eingeholt, Mockup in Figma gebaut.
  - Konten und Dienste eingerichtet und verwaltet (GitHub, MongoDB Atlas, Netlify, Umgebungsvariablen); Geheimnisse wie das Datenbank-Passwort habe ich nie an die KI gegeben.
  - Usability-Test selbst durchgeführt, Beobachtungen notiert und ausgewertet.
  - Jeden Zwischenstand im Browser und auf dem Handy getestet, Fehler gemeldet (z. B. den Ausfall am Testtag) und Korrekturen verlangt; Texte der Dokumentation geprüft und angepasst.

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Ich habe Ziele, Unterlagen und Entscheide vorgegeben, der Agent hat umgesetzt, und ich habe das Ergebnis geprüft und freigegeben. Typischer Ablauf pro Erweiterung: Ich wähle die Erweiterung → der Agent legt ein Issue mit Akzeptanzkriterien an, arbeitet in einem eigenen Branch, testet und öffnet einen Pull Request → die CI prüft automatisch → ich teste die App und gebe den Stand frei → Merge in `main`. **Handlungsspielraum des Agents:** Code schreiben und ausführen, Tests laufen lassen, Branches pushen, Issues und Pull Requests anlegen; bis PR #14 auch den Merge nach grüner CI, ab PR #16 führe ich die Merges selbst durch. **Bei mir:** Zugangsdaten und Passwörter, Einstellungen in Atlas und Netlify, Auswahl der Funktionen und des Umfangs. Eingegriffen habe ich bei Entscheiden über den Umfang (z. B. welche Wünsche aus dem Usability-Test umgesetzt werden, Instagram-Feed bewusst nicht), bei Fehlern im Betrieb und wenn Texte nicht passten (z. B. Gestaltung des Mockup-Dokuments).
- **Prompt-Vorgehen & Kontext:** Aufträge kurz und mit Ziel formuliert, die Unterlagen der Übungen (PDF) und eigene Dokumente direkt mitgegeben. Der Agent arbeitete in einem Claude-Projekt, das Unterlagen und frühere Entscheide über die Wochen behielt. Beispiele:
  - «Was können wir alles einbauen für die beste Note?» → Vorschläge, danach Auswahl durch mich (Login + Foto, Dunkelmodus, Sprache, Projektorganisation).
  - «Mach verschiedene Tests wie Blackbox, Whitebox, Unit, End-to-End, Smoke, UI/UX und Penetrationstest und gib mir eine Review mit Score» → Testbericht mit Befunden.
  - Rückmeldungen nach Tests, z. B. die Notizen beider Testpersonen, die der Agent ins Protokoll übertrug.
- **Konfiguration & Werkzeuge:**
  - [`AGENTS.md`](AGENTS.md): Projektregeln für jeden Agenten (Stack, Struktur, Preisformel, Status-Ablauf, Konventionen wie `userId`-Filter und Texte nur über `t()`, Arbeitsablauf Issue → Branch → PR → CI, «keine Geheimnisse im Repo», «keine neuen Abhängigkeiten ohne Rückfrage»).
  - [`.github/copilot-instructions.md`](.github/copilot-instructions.md), Prompt-Dateien in [`.github/prompts/`](.github/prompts) und MCP-Server in [`.vscode/mcp.json`](.vscode/mcp.json) (Svelte-Dokumentation, MongoDB nur lesend), siehe [4.2.2](#422-ki-agenten-workflow-im-repository-agentsmd-prompt-dateien-mcp).
  - [`.github/pull_request_template.md`](.github/pull_request_template.md) mit Abschnitt zum KI-Einsatz; Commits mit KI-Beteiligung tragen `Co-Authored-By: Claude`.
- **Prüfung & Überarbeitung:**
  - **Automatisch:** Typprüfung, 355 Tests und Build bei jedem Pull Request ([4.2.3](#423-teststrategie-mit-sieben-testarten)); Server-Tests zusätzlich gegen eine echte MongoDB.
  - **Von Hand:** Jeder Stand im Browser und auf dem Handy, Screenshots hell und dunkel angesehen, Texte gelesen.
  - **Fehler erkannt und behoben**, Beispiele: Am Testtag zeigte die App nur «500 Internal Error». Ursache war ein veraltetes Datenbank-Passwort in Netlify; die App wurde danach robuster gemacht (PR #14). Ein CSRF-Verdacht des Agents erwies sich als Eigenheit des Dev-Servers und wurde gegen den Produktions-Build nachgeprüft. Weitere Beispiele im [KI-Protokoll](docs/ki-einsatz.md) unter «Was nicht funktioniert hat».
  - **Urheberrecht und Quellen:** Keine fremden Bilder oder Texte; Icons und Beispielbilder sind eigens erstellt; alle Bibliotheken mit Lizenz in [Kapitel 7](#7-anhang-optional) aufgeführt.

### 6.3 Reflexion
_[Entwurf von Claude als Gedankenstütze. Bitte in eigenen Worten neu schreiben und diese Zeile löschen.]_
- **Nutzen:** Mit dem Agenten konnte ich in der verfügbaren Zeit deutlich mehr umsetzen und testen, als ich allein geschafft hätte. Vor allem Tests, Sicherheit und Barrierefreiheit wären ohne KI kaum in diesem Umfang möglich gewesen.
- **Grenzen:** Die KI kann nicht mit Nutzer:innen sprechen. Personas, Testpersonen und Entscheide musste ich selbst liefern. Fehler im Betrieb (falsches Passwort in Netlify) sah die KI erst, als ich sie meldete.
- **Risiken:** Die KI schreibt schnell viel Code, den ich nicht Zeile für Zeile selbst geschrieben habe. Deshalb waren Tests, CI und das Prüfen im Browser so wichtig. Ein weiteres Risiko sind Geheimnisse; deshalb habe ich Passwörter nie in den Chat gegeben.
- **Was ich mitnehme:** Klare Aufträge mit Ziel und Unterlagen bringen bessere Ergebnisse. Und ein Agent braucht feste Regeln im Repository (`AGENTS.md`), damit er über Wochen gleich arbeitet.

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten. Diese Angaben sind verpflichtend, auch wenn der Anhang weggelassen wird. Sie können alternativ an den betreffenden Stellen der Dokumentation oder in einer verlinkten Quellenübersicht im Repository stehen. Erforderliche Hinweise direkt im Code oder bei verwendeten Inhalten bleiben zusätzlich bestehen.

- **Quellen:**

  | Inhalt | Quelle | Lizenz |
  |---|---|---|
  | Schrift Inter | [rsms/inter](https://github.com/rsms/inter) über `@fontsource-variable/inter` | SIL Open Font License 1.1 |
  | SvelteKit, Svelte, Vite, `@sveltejs/adapter-netlify` | [svelte.dev](https://svelte.dev), [vite.dev](https://vite.dev) | MIT |
  | MongoDB Node.js-Treiber `mongodb` | [mongodb/node-mongodb-native](https://github.com/mongodb/node-mongodb-native) | Apache-2.0 |
  | Vitest, `@vitest/coverage-v8`, Prettier, svelte-check | npm | MIT |
  | Playwright, TypeScript (für die Typprüfung) | npm | Apache-2.0 |
  | axe-core, `@axe-core/playwright` | [dequelabs/axe-core](https://github.com/dequelabs/axe-core) | MPL-2.0 |
  | Icons (Navigation, Kamera, Bild, Plus, Zurück) und Favicon | eigene SVG-Pfade | – |
  | Beispielbilder der fünf Beispielwerke | eigens mit Python erzeugt: [`scripts/beispielbilder/`](scripts/beispielbilder) | – |
  | Vorlage dieser Dokumentation | `VORLAGE_README.md` des Moduls (Moodle) | – |

  Die Abhängigkeiten werden über npm bezogen und nicht im Repository mitgeliefert; ihre Lizenztexte liegen in den jeweiligen Paketen.
- **Testskript & Materialien:** [Usability-Test: Testplan und Protokoll](docs/usability/protokoll.md), [Testbericht der automatisierten Tests](docs/tests/testbericht.md)
- **Rohdaten/Auswertung:** [Issue Map](docs/usability/issue-map.png), Feedback Grid im [Protokoll](docs/usability/protokoll.md#feedback-grid), Bewertung in [3.5](#35-validate), [KI-Protokoll](docs/ki-einsatz.md)
