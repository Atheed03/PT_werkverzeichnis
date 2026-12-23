# Rebuilds the Issue Map from the usability doc as a static SVG (light colours)
ink, quiet, rule, edge = '#1A1A1A', '#5F5F5A', '#E4E4DF', '#9A9A94'
blue, idea, good, warn, tint = '#1F5FAD', '#7A4FB0', '#2E7D4F', '#B26B00', '#F4F4F1'
c1, c2, c3, c4 = 136, 286, 436, 586
o = []
def t(x, y, s, **a):
    attrs = ' '.join(f'{k.replace("_","-")}="{v}"' for k, v in a.items())
    o.append(f'<text x="{x}" y="{y}" {attrs}>{s}</text>')
def head(x): o.append(f'<rect x="{x}" y="72" width="142" height="48" rx="8" fill="{blue}" fill-opacity="0.12" stroke="{blue}" stroke-width="1.5"/>')
def frage(x): o.append(f'<rect x="{x}" y="128" width="142" height="44" rx="8" fill="{tint}" stroke="{edge}"/>')
def note(x, y, h, c, zeilen):
    o.append(f'<rect x="{x+4}" y="{y}" width="134" height="{h}" rx="6" fill="{c}" fill-opacity="0.15" stroke="{c}" stroke-width="1.25"/>')
    for i, z in enumerate(zeilen): t(x + 12, y + 20 + 15 * i, z, fill=ink)
t(24, 30, 'Alle Aufgaben gelöst, aber der Künstlerfaktor wird als «Aufwand» verstanden', font_size=15, font_weight=600, fill=ink)
t(24, 50, 'Issue Map · Usability-Test vom 16.12.2026 (TP1, TP2) und freier Test mit einer Malerin (TP3)', fill=quiet)
for x in (130, 282, 432, 582): o.append(f'<line x1="{x}" y1="72" x2="{x}" y2="826" stroke="{rule}"/>')
for y in (180, 404, 670): o.append(f'<line x1="24" y1="{y}" x2="736" y2="{y}" stroke="{rule}"/>')
t(24, 100, 'Arbeitsschritt', fill=quiet); t(24, 154, 'Fragestellung', fill=quiet)
for x, h, f in [(c1, ('Übersicht +', 'Filter (A4)'), ('F5 Verfügbares', 'F6 Nutzen?')),
                (c2, ('Bild erfassen', '+ Preis (A1)'), ('F1 Weg gefunden?', 'F2 Preis klar?')),
                (c3, ('Verkauf (A2)', 'Rechner (A3)'), ('F3 Verkauf?', 'F4 Rechner?')),
                (c4, ('Einstellungen', 'Zusatzaufgabe'), ('Z Darstellung', 'gefunden?'))]:
    head(x); frage(x)
    t(x + 71, 92, h[0], text_anchor='middle', font_size=13, font_weight=600, fill=ink)
    t(x + 71, 110, h[1], text_anchor='middle', font_size=13, font_weight=600, fill=ink)
    t(x + 71, 146, f[0], text_anchor='middle', fill=ink); t(x + 71, 162, f[1], text_anchor='middle', fill=ink)
o.append(f'<rect x="24" y="192" width="100" height="44" rx="8" fill="none" stroke="{edge}" stroke-width="1.25"/>')
t(74, 211, 'TP1', text_anchor='middle', font_size=13, font_weight=600, fill=ink); t(74, 227, 'kein Künstler', text_anchor='middle', fill=quiet)
note(c1, 192, 76, warn, ['Nur Platzhalter,', 'keine Bilder: als', 'Nicht-Künstler', 'anfangs verwirrt'])
note(c1, 276, 46, warn, ['Neues Konto', 'startet leer'])
note(c1, 330, 61, good, ['Verfügbare Bilder', 'selbständig', 'gefunden'])
note(c2, 192, 61, good, ['Bild mit Preis', 'selbständig', 'erfasst'])
note(c2, 261, 61, warn, ['F2: Faktor als', '«Aufwand»', 'verstanden'])
note(c3, 192, 76, good, ['Verkauf und', 'Schnellrechner', 'selbständig', 'gefunden'])
note(c4, 192, 46, good, ['Hell/Dunkel', '«super»'])
note(c4, 246, 61, good, ['DE/EN «top»,', 'international', 'nutzbar'])
note(c4, 315, 46, idea, ['Idee: US-Dollar,', 'Versandkosten'])
o.append(f'<rect x="24" y="416" width="100" height="44" rx="8" fill="none" stroke="{edge}" stroke-width="1.25"/>')
t(74, 442, 'TP2', text_anchor='middle', font_size=13, font_weight=600, fill=ink)
note(c1, 416, 46, good, ['Verfügbare Bilder', 'schnell gefunden'])
note(c1, 470, 61, idea, ['Idee: Feed wie', 'Instagram, Werke', 'anderer sehen'])
note(c2, 416, 46, good, ['Bild mit Preis', 'gut erfasst'])
note(c2, 470, 61, idea, ['Idee: Feld für', 'Beschreibung und', 'Geschichte'])
note(c2, 539, 61, warn, ['F2: Faktor als', '«Aufwand»', 'verstanden'])
note(c3, 416, 46, good, ['Verkauf und Preis', 'gut gelöst'])
note(c3, 470, 76, warn, ['Wunsch: Verkauf', 'rückgängig machen.', 'Gibt es schon, ist', 'aber versteckt'])
note(c3, 554, 46, idea, ['Idee: Status', '«reserviert»'])
note(c3, 608, 46, idea, ['Idee: geplante', 'Werke speichern'])
note(c4, 416, 46, good, ['Dunkel klar und', 'schnell gefunden'])
o.append(f'<rect x="24" y="682" width="100" height="44" rx="8" fill="none" stroke="{edge}" stroke-width="1.25"/>')
t(74, 701, 'TP3', text_anchor='middle', font_size=13, font_weight=600, fill=ink); t(74, 717, 'Malerin', text_anchor='middle', fill=quiet)
t(74, 744, 'frei ausprobiert', text_anchor='middle', fill=quiet)
note(c1, 682, 61, good, ['Gute Übersicht', 'über die eigenen', 'Werke'])
note(c1, 751, 61, idea, ['Idee: Portfolio,', 'Meldung, wenn', 'Kund:in interessiert'])
note(c2, 682, 76, warn, ['Faktor erst nach', 'Erklärung klar:', '«Schritt für Schritt', 'erhöhen»'])
for x, c, s in [(24, warn, 'Problem / Hindernis'), (200, good, 'Positiv / gelöst'), (360, idea, 'Idee / Wunsch')]:
    o.append(f'<rect x="{x}" y="842" width="12" height="12" rx="3" fill="{c}" fill-opacity="0.15" stroke="{c}"/>')
    t(x + 18, 852, s, fill=quiet)
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 872" width="760" height="872" '
       'font-family="Inter, Helvetica, Arial, sans-serif" font-size="11.5">'
       '<rect width="760" height="872" fill="#FFFFFF"/>' + ''.join(o) + '</svg>')
open('/home/claude/pt/docs/usability/issue-map.svg', 'w').write(svg)
