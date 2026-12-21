# Lernpfad: Daten und Zufall

Interaktiver Lernpfad für die **9. Jahrgangsstufe (Mathematik, Realschule Bayern)**, LehrplanPLUS **M9 (I), Lernbereich 8** und **M9 (II/III), Lernbereich 7 „Daten und Zufall“** (je ca. 9 Std.). Die Kompetenzerwartungen beider Wahlpflichtfächergruppen sind wortgleich. Beim ersten Öffnen wählen die Schülerinnen und Schüler ihre Wahlpflichtfächergruppe (siehe „Wahlpflichtfächergruppe“). Die Schülerinnen und Schüler erarbeiten das Kapitel selbstständig. Sie führen Zufallsexperimente durch oder simulieren sie, entdecken Regeln selbst und üben auf ihrem Niveau.

Der Lernpfad eignet sich für einen Projekttag mit echten Experimenten (Würfeln in Gruppen, Gummibärchen, Kronkorken, Wettkönig-Würfel, Säckchen, Schnüre, Schweinewürfeln). Kontexte, Bezeichnungen und Merksätze folgen den Materialien des Projekttags (Präsentation und Arbeitsheft). Er funktioniert aber auch allein, weil alle Experimente zusätzlich simuliert werden.

> **Status: Beta-Phase – in Prüfung.** Alle Stationen müssen noch von der Lehrkraft fachlich und didaktisch geprüft werden. Sie sind noch **nicht für den Unterricht freigegeben**. Erklärvideos sind noch nicht eingetragen (siehe „Noch offen“).

Die Seite besteht aus **einer einzigen Datei** (`index.html`) ohne Abhängigkeiten, Build-Schritte oder Server. Sie läuft im Browser, auch auf dem iPad.

## Aufbau jeder Station

1. **Entdecken:** Experiment, Simulation oder geführte Fragen, optional mit Erklärvideo (YouTube).
2. **Regel formulieren:** Lückentext oder Auswahlfragen mit direkter Rückmeldung.
3. **Merkheft-Eintrag:** gelb markierter Kasten mit Beispiel, der ins Merkheft abgeschrieben wird (Bestätigung per Häkchen).
4. **Üben:** drei Niveaus (leicht, standard, plus) mit zufällig erzeugten Aufgaben, Tipps und Lösungsweg. Eine Aufgabe zählt nur, wenn sie ohne angezeigten Lösungsweg gelöst wird (Auswahlaufgaben im 1. Versuch, Eingabeaufgaben spätestens im 2. Versuch). Tipps kosten nichts. Ein erneutes Antippen des aktiven Niveaus tauscht die Aufgabe nicht aus, ein Niveauwechsel startet eine neue Aufgabe.
5. **Exit-Ticket:** drei Fragen aus einem Fragen-Pool in zufälliger Reihenfolge, je ein Versuch. Ab 2 von 3 richtig erscheint eine Check-in-Karte mit Datum, geübtem Niveau und Kontrollcode. Danach wird die nächste Station freigeschaltet.

**Eingaben:**
- Wahrscheinlichkeiten und relative Häufigkeiten dürfen als Bruch (`1/6`), Dezimalzahl (`0,17`) oder in Prozent (`16,7 %`) eingegeben werden. Die Regel steht unter jedem Eingabefeld:
  - **Bruch:** muss exakt stimmen, gekürzt oder ungekürzt (`2/12` für ⅙ ist richtig, `17/100` nicht).
  - **Dezimalzahl:** mindestens zwei Nachkommastellen, **Prozent:** mindestens ganze Prozent. Richtig ist der korrekt gerundete Wert (`0,17`, `17 %`, `16,7 %`, `0,1667`). Abgeschnittene Werte (`0,16`, `0,166`) zählen nicht. Genaue Werte mit weniger Stellen (`0,5`) sind richtig.
  - **0 und 1** (bzw. 0 % und 100 %) zählen nur beim unmöglichen bzw. sicheren Ereignis. Bei P = 1/200 ist `0` also falsch.
  - Werte unter 0 oder über 1 bzw. 100 % werden nicht gewertet, sondern mit einem Hinweis zurückgegeben. Das gilt auch für eine Zahl über 1 ohne Prozentzeichen (z. B. `50`).
- Anzahlen (z. B. „Wie oft …?“, „Wie viele Ergebnisse …?“) müssen ganze, nicht negative Zahlen sein. Kommazahlen oder negative Werte werden ohne Versuchskosten mit einem Hinweis zurückgegeben. `1.000` wird als Tausend gelesen.
- Ereignisse und Ergebnisräume werden als Menge eingegeben, indem man die Ergebnisse antippt. Für das unmögliche Ereignis gibt es den Baustein **„{ } leere Menge“**. Wer gar nichts antippt, bekommt einen Hinweis statt einer Wertung.
- **Rückmeldung beim Üben:** Jede Falschoption einer Auswahlaufgabe hat eine eigene Begründung. Bei Eingaben werden typische Fehler gezielt benannt, ohne die Lösung zu verraten: Gegenereignis angegeben, „Chance“ statt Wahrscheinlichkeit, Farben statt Felder gezählt, mit/ohne Zurücklegen verwechselt, bei „oder“ doppelt gezählt, überflüssiges Prozentzeichen, fehlende oder überzählige Ergebnisse einer Menge (`fehlerNote()`, Feld `fehler` in den Aufgaben).
- Bei Auswahlaufgaben kann jede Falschoption eine eigene Begründung bekommen. Automatische Tests prüfen, dass in jeder Auswahlaufgabe genau eine Option fachlich richtig ist (gleichwertige Mengen, Brüche und Prozentwerte werden erkannt).

Im Kopf der Seite gibt es eine Übersicht aller Merkheft-Einträge zum Nachlesen, Drucken oder als PDF sichern.

## Stationen

| Nr. | Station | Kompetenzerwartung (LehrplanPLUS M9 (I) LB 8 / M9 (II/III) LB 7) | Stand |
|---|---|---|---|
| 1 | Zufallsexperimente und Häufigkeiten: 60 Würfe pro Gruppe mit Strichliste und Vergleich mit 600 Würfen der Klasse, Gummibärchen-Päckchen auszählen (DR, R, O, Gr, G, W), absolute und relative Häufigkeit, erwartete Anzahl als Richtwert; Übungsdaten passend zum Gerät (Binomialmodell), Vergleich Tim/Mia prüft „mehr Sechsen ≠ größerer Anteil“ | Wiederholung aus Jgst. 8 (I: LB 7; II/III: LB 6) | in Prüfung |
| 2 | Das Gesetz der großen Zahlen: Einstieg Kronkorkenwurf mit unbewertetem Tipp, Simulation (Kronkorken, Wettkönig-Würfel, Reißnagel, Legostein, Münze, Würfel) mit Verlaufsdiagramm, Tabelle „Anfang und Ende“ (nach 10, 20, 50, 100 und mehr Würfen), Vergleich mehrerer Reihen, optional eigene Versuchsreihe eintragen, Lückentext | empirisches Gesetz der großen Zahlen beschreiben | in Prüfung |
| 3 | Der Ergebnisraum Ω; festlegen, was beobachtet wird (Wettkönig: Farbe statt Feld); Gummibärchen, Säckchen mit R, B, S, G (ohne Zurücklegen 12 Ergebnisse) | Ergebnisraum bilden | in Prüfung |
| 4 | Ereignis und Gegenereignis als Teilmengen am Säckchen, Arten von Ereignissen (unmöglich, sicher, Elementarereignis), inklusives „oder“, Gegenereignis sprachlich begründen | Ereignisse und Gegenereignisse als Teilmengen darstellen | in Prüfung |
| 5 | Wahrscheinlichkeit nach Laplace, Wettkönig-Würfel (20 Felder: 7 rot, 5 grün, 5 gelb, 3 blau; für die Farben kein Laplace-Experiment, für die Felder schon), Glücksrad mit 12 Sektoren gestalten, P(Ē) = 1 − P(E), „1 Gewinn unter 5 Losen“ gegen „Chance 1 zu 5“, „fifty-fifty“ | Laplace-Wahrscheinlichkeit benutzen und abgrenzen; Wahrscheinlichkeiten berechnen | in Prüfung |
| 6 | Schätzen, begründen, vergleichen: Glücksräder (1. schätzen, unbenotet → 2. mit Viertel-/Halbkreis begründen → 3. rechnen, Winkel erst jetzt sichtbar → 4. Abweichung in Prozentpunkten), Kreise aus Schnüren (Enden F1-E1 … F2-E2, 12 Pfade, davon 8 großer Kreis; Partnerende wird ausgelost, Rückmeldung aus den eigenen Daten, Modellwert ⅔), Schweinewürfeln (Positionen Sau, Suhle, Haxe, Schnauze, Backe mit 1, 5, 5, 10, 15 Punkten; Spielregel, beobachtete Häufigkeiten mit Gleichständen, Modellwerte getrennt) | Wahrscheinlichkeiten abschätzen, begründen und mit der Berechnung vergleichen | in Prüfung |
| 7 | Abschluss-Check | alle | in Prüfung |
| Z | Zusatz: Wiederholung Zählprinzip (Schloss, Münze, Menü), Säckchen mit und ohne Zurücklegen (16 bzw. 12 Ergebnisse), Baumdiagramm und Pfadregeln; dieselbe Urne mit und ohne Zurücklegen nebeneinander, Nullpfade gestrichelt und als „unmöglich“ markiert, Musterzeichnungen in den Zusatzaufgaben | Wiederholung: Zählprinzip (M5, 1.4 Kombinatorik), Baumdiagramm zum Darstellen von Ergebnissen (M8, I: LB 7; II/III: LB 6). **Ausblick auf Jgst. 10** (I und II/III: LB 5): Pfadwahrscheinlichkeiten und Pfadregeln – nicht Teil von M9 | in Prüfung |

**Abschluss-Check (Station 7):** 12 Aufgaben aus den Stationen 1–6 mit insgesamt 16 Punkten (je 1 oder 2 Punkte), ein Versuch pro Aufgabe. Die Rückmeldung kommt erst in der Auswertung. Bestanden ab 8 Punkten (50 %). Keine Note. Vor der ersten Aufgabe erklärt eine Startkarte die Regeln. Jede abgegebene Antwort wird gespeichert, sodass ein unterbrochener Check (Wechsel ins Merkheft, Neuladen) an derselben Stelle weitergeht. Die Zusatzaufgaben zu Station 7 erscheinen erst nach der Auswertung. Bei Bestehen steht die Check-in-Karte direkt unter dem Ergebnis. Alle Check-in-Karten lassen sich in der Übersicht unter „Deine Check-in-Karten“ jederzeit wieder aufrufen.

| Nr. | Station | Kompetenz | Art | Punkte |
|---|---|---|---|---|
| 1 | 1 | relative Häufigkeit berechnen | Eingabe | 1 |
| 2 | 1 | relative Häufigkeit eines Ereignisses aus einer Tabelle berechnen | zweiteilig: a) absolute Häufigkeit, b) relative Häufigkeit | 2 |
| 3 | 2 | Wahrscheinlichkeit mit einer langen Versuchsreihe schätzen | Eingabe | 1 |
| 4 | 2 | Gesetz der großen Zahlen deuten | Auswahl | 1 |
| 5 | 3 | Ergebnisraum angeben | Auswahl | 1 |
| 6 | 3 | Anzahl der Ergebnisse im Ergebnisraum bestimmen | Eingabe | 1 |
| 7 | 4 | Ereignis als Menge angeben | Menge | 1 |
| 8 | 4 | Gegenereignis aus einer Beschreibung als Menge angeben | Menge (1 Teilpunkt, wenn genau ein Ergebnis fehlt oder zu viel ist) | 2 |
| 9 | 5 | Laplace-Wahrscheinlichkeit berechnen (Spielwürfel) | Eingabe | 1 |
| 10 | 5 | Wahrscheinlichkeit des Gegenereignisses berechnen (Urne) | zweiteilig: a) P(Farbe), b) P(nicht Farbe) | 2 |
| 11 | 5 | Chance und Wahrscheinlichkeit unterscheiden | Auswahl | 1 |
| 12 | 6 | Wahrscheinlichkeit am Glücksrad mit Mittelpunktswinkeln bestimmen | zweiteilig: a) Winkel, b) P | 2 |

- **Vergleichbarkeit:** Jede Position hat eine feste Kompetenz und einen festen Aufgabentyp. Zufällig sind nur Zahlen und Kontexte.
- **Teilpunkte:** Bei zweiteiligen Aufgaben gibt es je Teil 1 Punkt. Teil b zählt auch, wenn er rechnerisch zu einem falschen Teil a passt (Folgefehler, in der Auswertung ausgewiesen). Beim Gegenereignis als Menge gibt es 1 Punkt, wenn genau ein Ergebnis fehlt oder zu viel ist, aber nicht, wenn E statt Ē angegeben wurde.
- **Wiederholung:** Für jede Station mit Lücken gibt es in der Auswertung einen Knopf „▶ Station k üben“, der direkt zum Üben springt.
- **Varianten:** Jeder Durchgang hat eine fünfstellige Variantennummer (über jeder Aufgabe und in der Auswertung). Gleiche Nummer bedeutet gleiche Aufgaben. In der Lehrkraft-Ansicht lässt sich jede Variante mit Lösungen anzeigen. Mit `?variante=12345` an der Adresse bekommt die Klasse beim ersten Versuch genau diese Aufgaben, Wiederholungen bekommen neue.
- **Auswertung:** Punkte je Station mit den nicht sicheren Kompetenzen, danach jede Aufgabe vollständig: Aufgabenstellung mit Tabelle, Glücksrad oder Urne, eigene Antwort, richtige Antwort, kurze Fehleranalyse (z. B. „Gegenereignis berechnet“, Rundung, fehlende Elemente einer Menge), Lösungsweg und Wiederholungsempfehlung.

**Zusatzstation Baumdiagramm:** Baumdiagramme zum Darstellen von Ergebnissen kommen laut LehrplanPLUS schon in M8 vor (I: LB 7; II/III: LB 6), das Zählprinzip in M5 (1.4 Kombinatorik). Pfadwahrscheinlichkeiten und Pfadregeln stehen erst in M10, LB 5 (I und II/III). Die Station ist deshalb freiwillig. Sie wird nach Station 5 freigeschaltet und zählt nicht für den Abschluss-Check.

**Speicherstand:** Der Fortschritt trägt eine Schema-Version (`v`). Ändern sich die Schritte einer Station, rechnet `migrate()` vorhandene Fortschritte um (v2: neuer Schritt in Station 5; v3: neuer Schritt „Gummibärchen“ in Station 1 und „Wiederholung: Zählprinzip“ in der Zusatzstation, ein angefangener Abschluss-Check wird verworfen, weil sich Aufgaben geändert haben).

**Lehrplanabgleich:** Alle Angaben zu Jahrgangsstufen und Lernbereichen wurden am 21.12.2026 mit den Fachlehrplänen auf www.lehrplanplus.bayern.de verglichen. Der Begriff „Elementarereignis“ kommt in den Fachlehrplänen M5 bis M10 nicht vor. Er stammt aus dem Projekttag-Material und ist im Merkheft als Zusatzbegriff gekennzeichnet.

## Zusatzaufgaben

Freiwillige Aufgaben (3 je Station, dazu „Gemischte Aufgaben“ und Aufgaben zur Zusatzstation), jeweils mit Niveau (🟢 leicht, 🟡 standard, 🔴 plus). Tipp und Lösung lassen sich getrennt aufklappen. Es gibt keine automatische Prüfung. Über den Button „🧩 Zusatzaufgaben“ im Kopf lassen sich alle Aufgaben der freigeschalteten Stationen drucken, wahlweise mit Tipps und Lösungen.

## Simulationen und Modellwerte

Kronkorken, Reißnagel, Legostein und das Schwein beim Schweinewürfeln sind unregelmäßige Zufallsgeräte. Die Simulation verwendet dafür **angenommene Modellwerte**. Die Seite weist darauf hin, dass echte Gegenstände andere Werte liefern können.

| Gerät | Modellwerte |
|---|---|
| Kronkorken | Rückenlage 0,6 · Zackenlage 0,4 |
| Reißnagel | Rücken 0,6 · Seite 0,4 |
| Legostein 2 × 4 | 1 (Noppen oben) 0,35 · 2 (Noppen unten) 0,05 · 3, 4 (lange Seiten) je 0,27 · 5, 6 (kurze Seiten) je 0,03 |
| Schwein | Sau 0,65 · Suhle 0,22 · Haxe 0,09 · Schnauze 0,03 · Backe 0,01 |
| Wettkönig-Würfel | rot 7/20 · grün 5/20 · gelb 5/20 · blau 3/20 (exakt, 20 gleich große Felder) |
| Kreise aus Schnüren | ein großer Kreis ⅔ · zwei kleine Kreise ⅓ (exakt) |

Die Werte sind **Beispielwerte**. Sie hängen von Material, Bauform, Untergrund und Wurftechnik ab. Die Simulation in Station 2 zeigt die verwendeten Werte an.

- **Zentral anpassen:** Die Werte stehen im Skript nur unter `GERAETE` und `SCHWEIN`. Station 1 und die Übungsaufgaben in Station 2 lesen sie von dort.
- **Eigene Klassendaten:** In der Simulation (Station 2) lassen sich unter „Eigene Klassendaten als Simulationsgrundlage verwenden“ die absoluten Häufigkeiten einer echten Versuchsreihe (mindestens 50 Würfe) eintragen. Die Simulation rechnet dann mit diesen relativen Häufigkeiten. Die Daten werden nicht gespeichert.
- **Eigene Versuchsreihe:** Die optionale Eingabe in Station 2 prüft die kumulativen Werte, auch mit leeren Zwischenfeldern. Zwischen zwei Messpunkten können höchstens so viele Treffer hinzukommen, wie Würfe dazukommen. Bei einem Fehler oder einer Änderung verschwindet die alte Auswertung.
- **Simulation:** Eine Reihe hat höchstens 5000 Würfe (dann wird der Klick gekürzt und angezeigt). „Neue Reihe starten“ und ein Gerätewechsel bewahren die bisherige Reihe (ab 50 Würfen, bis zu 4 Reihen) zum Vergleich. Der Messstand wird gespeichert (`state.sim`, ausgedünnt), damit die Kurve nach dem Neuladen und im Schritt „Beobachtungen auswerten“ wieder erscheint. Eigene Klassendaten werden nicht gespeichert.
- **Formulierung:** Die Stabilisierung wird als langfristige Tendenz beschrieben („in der Regel“), nicht als garantierte Nähe in einer einzelnen Reihe.

## Herkunft der Ideen

Die Stationen greifen Ideen aus Materialien eines Projekttags „Daten & Zufall“ (Mathe 9) auf: Versuchsreihen mit Kronkorken, Reißnagel und Legostein, Lückentext zum Gesetz der großen Zahlen, Kreise aus Schnüren (nach Beutelspacher), Schweinewürfeln und Baumdiagramm-Faltblatt. Dabei wurden zwei fachliche Ungenauigkeiten der Vorlagen bewusst korrigiert:
- **Ereignis** ist eine Teilmenge des Ergebnisraums, nicht „ein möglicher Ausgang“. Der mögliche Ausgang heißt **Ergebnis**.
- Bei der Glücksrad-Zuordnung muss die Summe der Wahrscheinlichkeiten 100 % ergeben.

Alle Aufgaben, Merkkästen und Texte sind eigene Formulierungen. Es sind keine Inhalte aus Schulbüchern, Arbeitsheften oder Leistungsnachweisen übernommen.

### Noch offen

- [ ] **Prüfung und Freigabe** aller Stationen (fachliche Richtigkeit, Lehrplanbezug, Niveau der Aufgaben)
- [ ] **Erklärvideos:** In `VIDEOS` sind bisher nur Suchbegriffe eingetragen. Ohne Video-ID erscheint ein Button zur YouTube-Suche.
- [ ] **Modellwerte** für Kronkorken, Legostein und Schwein mit echten Klassendaten abgleichen
- [x] Regressionstests (siehe „Entwicklung und Tests“)

## Wahlpflichtfächergruppe

- Beim ersten Öffnen fragt der Lernpfad: „Wahlpflichtfächergruppe I“ oder „II/III“. Die Wahl wird gespeichert und lässt sich auf der Übersicht über „ändern“ wechseln. Der Fortschritt bleibt dabei erhalten.
- **Fester Link je Klasse:** `…/index.html?wpfg=1` (Gruppe I) bzw. `…/index.html?wpfg=23` (Gruppe II/III). Dann entfällt die Abfrage, und die Gruppe lässt sich nicht ändern. Kombinierbar mit der Lehrkraft-Ansicht: `?wpfg=1&lehrer=1`.
- Die Gruppe erscheint in der Kopfzeile, auf der Übersicht, auf den Check-in-Karten und auf den Ausdrucken (Merkheft, Zusatzaufgaben).
- Da die Kompetenzerwartungen wortgleich sind, sind Aufgaben, Exit-Tickets, Abschluss-Check und Kontrollcodes für beide Gruppen gleich.
- „Fortschritt zurücksetzen“ löscht auch die gewählte Gruppe (geteilte iPads).

## Nutzung

**Lokal:** `index.html` im Browser öffnen.

**Über GitHub Pages:** Die Seite wird mit dem Workflow `.github/workflows/pages.yml` veröffentlicht. Dafür muss im Repository unter *Settings → Pages → Build and deployment* die Quelle **„GitHub Actions“** eingestellt sein (nicht „Deploy from a branch“). Bei jedem Push auf `main` laufen zuerst die Tests. Nur wenn sie grün sind, wird `index.html` veröffentlicht. Bei Pull Requests laufen nur die Tests. Die Seite ist danach unter `https://<benutzername>.github.io/Lernpfad-Daten-und-Zufall/` erreichbar.

**Lehrkraft-Ansicht:** Mit `?lehrer=1` an der Adresse (`…/index.html?lehrer=1`) sind alle Stationen freigeschaltet. Nur genau der Wert `1` schaltet frei, `?lehrer=0` oder `?lehrer` nicht. Die Ansicht ist in der Kopfzeile gelb als „Lehrkraft-Ansicht“ gekennzeichnet. Sie speichert getrennt vom Lernfortschritt (eigener Speicherschlüssel): Ausprobieren in der Lehrkraft-Ansicht verändert den Fortschritt der Schülerinnen und Schüler auf demselben Gerät nicht. Auf der Übersicht steht eine Tabelle mit den gültigen Kontrollcodes je Station und Punktzahl für ein wählbares Datum (für den Abschluss-Check je Punktzahl von 8 bis 16).

**Kontrollcodes:** Der Code hängt von Station, Punktzahl und Datum ab. Ab dem 1. Januar 2027 fließt auch das Jahr ein, damit sich ein Code nicht im Folgejahr am selben Tag wiederholt. Für Daten vor 2027 gilt die bisherige Berechnung, vorhandene Check-in-Karten bleiben also gültig. Die Codes werden im Browser berechnet. Sie sind eine Plausibilitätsprüfung, kein Manipulationsschutz. Dafür wäre eine Lösung mit Server nötig.

**Geteilte iPads:** Auf der Übersicht gibt es den Button „Fortschritt zurücksetzen“ (mit Sicherheitsabfrage). Er löscht alle gespeicherten Daten auf dem Gerät.

**Fortsetzen:** Erledigte Schritte einer Station werden gespeichert. Nach dem Neuladen geht es beim nächsten offenen Schritt weiter. Die Übersicht zeigt je Station einen Fortschrittsbalken in Prozent, den Status (abgeschlossen, fortsetzen bei Schritt …, gesperrt), die Exit-Ticket-Punkte und die geübten Niveaus. Oben steht ein Button „Fortsetzen“ für die zuletzt bearbeitete Station.

**Wiederholen:** Eine abgeschlossene Station lässt sich von vorne durcharbeiten oder gezielt wiederholen („Direkt zu ‚Üben‘“ bzw. „Direkt zum Exit-Ticket“). Die Check-in-Karte bleibt dabei erhalten, bis ein neues Exit-Ticket bestanden ist.

**Smartphone, iPad, Barrierefreiheit:**
- Geprüft bei 320, 390, 768, 1024 und 1440 px Breite ohne seitenweites horizontales Scrollen. Breite Tabellen scrollen auf kleinen Bildschirmen in sich.
- Rote, grüne und gelbe Felder und Kugeln haben zusätzlich ein Muster (Streifen, Punkte, Querstriche), Linien im Verlaufsdiagramm unterschiedliche Strichart.
- Glücksräder, Urnen, Baumdiagramme und Verlaufsdiagramme haben eine Textbeschreibung für Screenreader. Alle Eingabefelder sind beschriftet, Mengenbausteine und Niveau-Wahl melden ihren Zustand (`aria-pressed`).
- Bedienung vollständig per Tastatur, sichtbarer Fokusrahmen. Nach einem Aufgabenwechsel springt der Fokus zur neuen Aufgabe.
- Ist am Gerät „Bewegung reduzieren“ eingestellt, scrollt die Seite ohne Animation.

**Mehrere Tabs:** Jede Änderung liest zuerst den aktuellen Speicherstand und ändert nur ihren Teil. Ein zweiter Tab mit älterem Stand überschreibt deshalb keinen Fortschritt. Änderungen aus einem anderen Tab erscheinen auf der Übersicht, „Fortschritt zurücksetzen“ in einem Tab lädt die anderen Tabs neu. Kann der Browser nicht speichern (z. B. privates Surfen, voller Speicher), erscheint ein gelber Hinweis unter der Kopfzeile.

## Erklärvideos einbinden

Ganz oben im Skript steht die Konfiguration `VIDEOS`. Pro Station kann eine YouTube-Video-ID eingetragen werden. Das Video wird dann datenschutzfreundlich (`youtube-nocookie.com`) eingebettet.

```js
const VIDEOS={
  s1:{videoId:'XXXXXXXXXXX',query:'absolute und relative Häufigkeit'},
  // s2 bis s6 und s8 (Zusatzstation) analog
};
```

## Datenschutz

- Es werden keine Namen oder Konten abgefragt und keine Daten an einen Server gesendet.
- Der Fortschritt (Wahlpflichtfächergruppe, Station, erledigte Schritte, geübtes Niveau, Ergebnis, Datum, Kontrollcode) liegt nur im `localStorage` des jeweiligen Browsers und lässt sich auf der Übersicht löschen.
- Der Kontrollcode auf der Check-in-Karte ist ein Plausibilitätscheck, kein Manipulationsschutz.
- Externe Inhalte werden nur beim Klick auf den YouTube-Link oder bei eingetragener Video-ID geladen.

## Technik

- Reines HTML, CSS und JavaScript in einer Datei, keine Bibliotheken.
- Aufbau und Bausteine (Übungen, Exit-Ticket, Abschluss-Check, Merkheft, Kontrollcodes) wie im Lernpfad „Rechtwinklige Dreiecke“.
- Aufgaben werden im Browser zufällig erzeugt, Lösungswege werden aus denselben Werten berechnet.
- Glücksräder, Urnen, Baumdiagramme und Verlaufsdiagramme sind SVG und werden im Code erzeugt.

Bericht zur Überarbeitung nach dem Projektauftrag (Änderungen, Kompetenzmatrix, Testprotokoll, offene Entscheidungen): [`docs/projektauftrag-bericht.md`](docs/projektauftrag-bericht.md).

## Entwicklung und Tests

Der Lernpfad bleibt **eine einzige Datei** (`index.html`) ohne Build-Schritt. Sie funktioniert weiterhin offline, auch als lokal geöffnete Datei. Die Schrift (Lexend, SIL Open Font License) ist in die Datei eingebettet, es gibt also keine Anfragen an Schriftdienste. `package.json` und `tests/` werden nur für die automatischen Tests gebraucht, nicht zum Benutzen.

**Tests lokal ausführen** (Node.js ab Version 20):

```bash
npm ci
npx playwright install chromium   # einmalig
npm test
```

Die Tests öffnen `index.html` in Chromium (Playwright) und verwenden den eingebauten Testläufer von Node.js (`node --test`). Zufallsaufgaben werden mit festem Startwert erzeugt und sind deshalb reproduzierbar.

| Datei | Inhalt |
|---|---|
| `tests/bausteine.test.js` | Testfälle 1 und 3: Eingabeprüfung an echten Aufgaben (1/200, 1/6, 0 und 1, ungültige Eingaben ohne Versuch), Anzahlen, leere Menge, genau eine richtige Auswahloption |
| `tests/stationen12.test.js` | Testfall 2 (kumulative Reihen mit Lücken), 60 Würfe und Klassentabelle, Gummibärchen, veraltete Auswertung, Häufigkeiten passend zum Gerät, Tim/Mia, erwartete Anzahl, Simulation: Neuladen, Reihenvergleich, Obergrenze, Gerätewechsel |
| `tests/stationen345.test.js` | Testfall 3 (Wettkönig-Würfel 7/5/5/3 statt Rad 1, 1, 2, 3, 3, 3), Säckchen und Arten von Ereignissen, Ergebnis festlegen, inklusives Oder, Gegenereignis begründen, „1 unter 5“/„1 zu 5“, eindeutige Exit-Ticket-Optionen, Migration des Speicherstands |
| `tests/station6-zusatz.test.js` | Testfälle 4, 5, 6: Urnen 3/6 und 4/8, Schnüre 12/8 Pfade, Zählprinzip, Säckchen mit/ohne Zurücklegen, Schnurreihe 99 zu 101 und Gleichstand, Schwein 319/117/45/9/10 und 320/117/45/9/9, Winkel erst nach der Schätzung, alle 180 zGen-Kombinationen durch Auszählen, Nullpfade, mit/ohne Zurücklegen |
| `tests/ueben-abschluss.test.js` | Testfälle 7–10: Zählregeln beim Üben, Text und Abbildung, Abschluss 7/16, 8/16, 16/16 und Teilpunkte, Freischaltungen, getrennter Lehrkraft-Speicher, Rückweg aus Merkheft/Zusatz, WPFG-Links, Tastatur, Druck mit/ohne Lösungen |
| `tests/mathematik.test.js` | Bewertung von Wahrscheinlichkeiten (Bruch, Dezimalzahl, Prozent, Grenzwerte), alle 22 Aufgabengeneratoren mit je 1000 Varianten, Auswahlaufgaben ohne Dubletten, Mengen, Baumdiagramme, eigene Versuchsreihe |
| `tests/speicherung.test.js` | Fortschritt mit mehreren Tabs, Synchronisation, Zurücksetzen, Speicherfehler, alte Speicherstände, Eingabesicherheit, Lehrkraftansicht, Kontrollcodes |
| `tests/rueckmeldung.test.js` | Begründung zu jeder Falschoption beim Üben, Rückmeldungen zu typischen Fehlern (Wahrscheinlichkeit, Anzahl, Menge) |
| `tests/exit-ticket.test.js` | Bestehensgrenze, Check-in-Karte, Freischaltung, Wiederholung mit neuen Fragen |
| `tests/abschluss.test.js` | 12 Aufgaben / 16 Punkte / ab 8 bestanden, feste Aufgabentypen je Position, Varianten, Punktvergabe, Auswertung |
| `tests/mobil.test.js` | alle Stationen bei 320, 375, 390, 507, 768, 1024 und 1440 px ohne horizontales Scrollen (simulierte Breiten in Chromium, keine echten Geräte) |
| `tests/barrierefreiheit.test.js` | Beschriftungen, `aria-pressed`, Fokus, Muster und Textbeschreibungen, reduzierte Bewegung, Fortschrittsanzeige |

**Automatisch:** GitHub Actions führt die Tests bei jedem Pull Request und vor jeder Veröffentlichung aus (siehe „Nutzung“).

**Typischer Ablauf für eine Änderung:** `index.html` bearbeiten → `npm test` → Pull Request → Tests in GitHub Actions grün → mergen → automatische Veröffentlichung.

## Schreibweisen

- Mengen in geschweiften Klammern, Elemente mit Strichpunkt getrennt: Ω = {1; 2; 3}; leere Menge { }
- Gegenereignis mit Strich: Ē
- Wahrscheinlichkeit P(E), Brüche mit Bruchstrich, Dezimalkomma, Prozent mit Leerzeichen (25 %)
