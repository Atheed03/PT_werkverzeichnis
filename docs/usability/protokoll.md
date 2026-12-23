# Usability-Test Werkverzeichnis – Testplan und Protokoll

Datum: 16.12.2026, Kleinklasse (vor Ort) · Testleitung: Atheed Mohamed · anonymisiert (TP1, TP2; zusätzlich TP3, siehe unten)

Getestete Version: Live-App auf dem Stand von Commit [`99c0ec0`](https://github.com/Atheed03/PT_werkverzeichnis/commit/99c0ec0) (Merge #14). Jede Testperson hatte ein eigenes Testkonto mit denselben vier Beispielwerken (Morgenlicht, Rheinufer (verkauft), Stille Stunde, Fragment III), Standardfaktor 7.5, Rundung auf CHF 5, Darstellung «Hell», Sprache Deutsch.

## Testaufgaben (Wortlaut für die Testpersonen)

Die Aufgaben nennen bewusst keine Begriffe aus der App.

**Ausgangslage:** Sie sind Malerin oder Maler und verkaufen Ihre Bilder an Märkten, in kleinen Ausstellungen und über Instagram. Seit kurzem verwenden Sie diese App für Ihre Bilder. Ihr Konto ist bereits eingerichtet, und vier ältere Bilder sind schon drin.

| Nr. | Aufgabe |
| --- | --- |
| A1 | Sie haben heute ein neues Bild fertig gemalt: «Abendrot», Acryl, 50 cm breit und 70 cm hoch, entstanden 2026. Für den Rahmen haben Sie 80 Franken bezahlt. Sie möchten das Bild in der App festhalten und dabei einen passenden Verkaufspreis bestimmen. |
| A2 | An Ihrem Marktstand hat heute jemand das Bild «Stille Stunde» gekauft. Sie möchten das in der App festhalten. |
| A3 | Eine Kundin fragt Sie auf Instagram, was ein Bild im Format 40 × 40 cm mit Rahmen etwa kosten würde. Den Rahmen würden Sie für 50 Franken kaufen. Das Bild gibt es noch nicht. Sie möchten der Kundin einen Preis nennen. Welchen Preis nennen Sie? |
| A4 | Eine Galerie möchte wissen, welche Ihrer Bilder Sie im Moment noch abgeben könnten. Finden Sie heraus, welche das sind. |
| Z | Zusatzaufgabe: Sie arbeiten oft abends im Atelier, und der helle Bildschirm blendet. Sie möchten die App für dunkle Umgebungen angenehmer einstellen. |

## Testziele und Erfolgskriterien

| Nr. | Fragestellung | Aufgabe | Erfolgreich, wenn … | Zielzeit |
| --- | --- | --- | --- | --- |
| F1 | Finden Nutzer:innen ohne Hilfe den Weg, ein neues Bild festzuhalten und einen Preis zu bestimmen? | A1 | «Abendrot» ist gespeichert, Preis CHF 980 (oder bewusst mit anderem Faktor) | 3 Min. |
| F2 | Verstehen sie, wie der Preis zustande kommt und was der Künstlerfaktor bewirkt? | A1 + Nachfrage | Testperson erklärt Faktor und Aufschlüsselung sinngemäss richtig | – |
| F3 | Wird der Verkauf eines Bildes gefunden? | A2 | «Stille Stunde» hat den Status «Verkauft» | 1 Min. |
| F4 | Wird der Schnellrechner gefunden, ohne ein Bild anzulegen? | A3 | Testperson nennt CHF 650 und hat kein Bild gespeichert | 1.5 Min. |
| F5 | Finden sie heraus, welche Bilder noch verfügbar sind? | A4 | Testperson nennt Morgenlicht, Fragment III und Abendrot | 1 Min. |
| F6 | Ist die App nützlich (Proof of Value)? | Abschlussinterview | Testperson würde den Preis verwenden oder die App nutzen | – |
| Z | Wird die Darstellung gefunden? | Zusatz | Darstellung steht auf «Dunkel» | 1 Min. |

Rechenwege: A1 = (50 + 70) × 7.5 + 80 = 980. A3 = (40 + 40) × 7.5 + 50 = 650.

## Ablauf

10 Minuten pro Person: 1 Minute Einführung («Getestet wird die App, nicht du», lautes Denken), 7 Minuten Aufgaben (eine nach der anderen, Hilfe erst nach 30 Sekunden Stillstand), 2 Minuten Abschlussinterview (Positives, Störendes, Preis verwenden?, Aufgaben realistisch?). Direkt danach Feedback Grid ausgefüllt.

## Protokoll

### TP1

Profil: Mitstudierende:r aus der Kleinklasse, keine künstlerische Tätigkeit, nutzt kein ähnliches Tool · Gerät: Laptop

| Aufgabe | Erfolg | Beobachtungen |
| --- | --- | --- |
| A1 Neues Bild mit Preis | selbständig | – |
| A2 Verkauf festhalten | selbständig | – |
| A3 Preis für Kundin | selbständig | – |
| A4 Verfügbare Bilder | selbständig | – |
| Z Dunkelmodus | selbständig | – |

### TP2

Profil: Mitstudierende:r aus der Kleinklasse · Gerät: Handy

| Aufgabe | Erfolg | Beobachtungen |
| --- | --- | --- |
| A1 Neues Bild mit Preis | selbständig | Gut gelöst. Wunsch: Feld für eine Beschreibung bzw. die Geschichte hinter dem Bild, auch für den Verkauf. |
| A2 Verkauf festhalten | selbständig | Gut gelöst. Wunsch: Status «reserviert» / «zur Auswahl»; Verkauf rückgängig machen können (gibt es bereits auf der Detailseite, wurde nicht bemerkt). |
| A3 Preis für Kundin | selbständig | Gut gelöst. Wunsch: geplante Werke oder Auftragsarbeiten speichern, um später darauf zurückzukommen. |
| A4 Verfügbare Bilder | selbständig | Klar und schnell gefunden. |
| Z Dunkelmodus | selbständig | Klar und schnell gefunden. |

### TP3 (zusätzlich, Zielgruppe)

Profil: Malerin aus dem persönlichen Umfeld (Familie) · Gerät: Handy · Datum: _[ergänzen]_ · Ablauf: frei ausprobiert, ohne die Aufgaben A1–Z

Weil TP1 und TP2 nicht zur Zielgruppe gehören, hat eine Malerin die App zusätzlich ausprobiert. Die Ergebnisse sind qualitativ und nicht direkt mit TP1 und TP2 vergleichbar; wegen der Nähe zur Testleitung sind eher wohlwollende Antworten zu erwarten.

| Thema | Beobachtung / Aussage |
| --- | --- |
| Bedienung | Kam gut mit der App zurecht und konnte sie ohne Hilfe anwenden. |
| Nutzen | Fand die App gut, weil sie damit eine Übersicht über ihre Werke hat. |
| Künstlerfaktor | Verstand den Faktor zuerst nicht. Nach einer kurzen Erklärung: Dann könne sie ihn Schritt für Schritt raufsetzen. |
| Wunsch | Ergänzung um ein Portfolio: Wenn eine Kundin oder ein Kunde dort ein Bild anwählt, bekommt sie in der App eine Benachrichtigung, dass jemand interessiert ist. |

## Abschlussinterview (F2, F6)

| Frage | TP1 | TP2 | TP3 |
| --- | --- | --- | --- |
| F2: Wie ist der Preis zustande gekommen? | Zusammenspiel von Grösse, Material und Aufwand | Zusammenspiel von Grösse, Material und Aufwand | Faktor zuerst nicht verstanden, nach Erklärung klar |
| F6: Würdest du den Preis so verwenden bzw. die App nutzen? | Nicht künstlerisch tätig; würde sie als Künstler:in verwenden | Nicht künstlerisch tätig; würde sie als Künstler:in verwenden | Findet sie gut, weil sie eine Übersicht über ihre Werke hat |

Grösse und Material wurden richtig erkannt. Den Künstlerfaktor beschrieben TP1 und TP2 als Aufwand, TP3 verstand ihn erst nach einer Erklärung; gemeint sind im Modell Erfahrung und Bekanntheit. Daraus entstand der Hinweis unter dem Regler (Issue I9, GitHub [#24](https://github.com/Atheed03/PT_werkverzeichnis/issues/24)).

## Feedback Grid

| Testperson | Was hat gut funktioniert, was hat gefallen? | Was hat nicht oder schlecht funktioniert, gestört oder gefehlt? | Welche neuen Ideen oder Anforderungen kamen auf? | Was war unklar (Abfolge, Begriffe, Texte)? |
| --- | --- | --- | --- | --- |
| TP1 | Alle Prozesse haben gut funktioniert. App handlich, inhaltlich einfach gehalten. Hell/Dunkel «super». Deutsch/Englisch «top», so auch international nutzbar. | Es sah am Anfang unübersichtlich aus, da keine Bilder drin waren, sondern nur Platzhalter. Ein neues Konto ist zuerst leer. | Weitere Währung (US-Dollar). Versandkosten im Preis berücksichtigen. | Als Nicht-Künstler am Anfang verwirrt, dass keine echten Bilder drin sind (nur Platzhalter). |
| TP2 | Alle Aufgaben gut lösbar. App übersichtlich, Abläufe verständlich. Filter und Dunkelmodus klar und schnell gefunden. | Verkauf lässt sich scheinbar nicht rückgängig machen (Funktion «Wieder verfügbar» existiert, wurde nicht bemerkt). Nur zwei Status (verfügbar/verkauft). | Beschreibung/Geschichte zum Bild. Status «reserviert» / «zur Auswahl». Geplante Werke und Auftragsarbeiten speichern. Langfristig: Feed wie Instagram mit Werken anderer Künstler:innen. | Nichts Grundlegendes unklar. |
| TP3 | Gute Übersicht über die eigenen Werke, ohne Hilfe bedienbar. | – | Portfolio, in dem Kund:innen ein Bild anwählen können; Benachrichtigung in der App, wenn jemand interessiert ist. | Bedeutung des Künstlerfaktors, bis er erklärt wurde. |

## Issue Map

![Issue Map](issue-map.png)

Beide Testpersonen haben alle Aufgaben selbständig gelöst. Den Künstlerfaktor hat aber keine der drei Personen von selbst richtig verstanden. Hindernisse beim Bedienen gab es zwei: Platzhalter statt Bilder beim Einstieg (TP1) und das Rückgängigmachen eines Verkaufs, das es zwar gibt, das TP2 aber nicht bemerkt hat. Alle übrigen Punkte sind Wünsche für neue Funktionen.

Die Bewertung der Issues (Schweregrad nach Nielsen, Priorität) und die daraus abgeleiteten Verbesserungen stehen in der [README, Kapitel 3.5](../../README.md#35-validate).
