# Überarbeitung nach Projektauftrag – Bericht

Stand: 17.12.2026 · Lernpfad „Daten und Zufall“, Mathematik 9 (WPFG I und II/III) · Status weiterhin **Beta**

## Kurzfassung

Die sechs Zuständigkeiten des Auftrags sind in fünf Pull Requests umgesetzt (gemeinsame Bausteine, Stationen 1–2, Stationen 3–5, Station 6 und Zusatzstation, Üben/Abschluss/Navigation). Alle zehn Testfälle des Auftrags sind als automatische Tests abgedeckt. Die Suite hat 79 Tests, alle grün. Nicht möglich waren der Abgleich mit LehrplanPLUS (aus der Cloud gesperrt) und Tests auf echten iPads.

## Änderungen nach Stationen

**Gemeinsame Bausteine**
- Mengen: eigener Baustein „{ } leere Menge“. Ohne Auswahl gibt es einen Hinweis statt einer Wertung.
- Anzahlen: nur ganze, nicht negative Zahlen; `1.000` wird als Tausend gelesen; Kommazahlen kosten keinen Versuch.
- Auswahlaufgaben: Begründung je Falschoption möglich; Tests prüfen, dass genau eine Option fachlich richtig ist (gleichwertige Mengen, Brüche, Prozente).
- Sollwerte 0 und 1 ohne Sondertoleranz. Schnittstellen der Bausteine im Code dokumentiert.

**Station 1**
- Übungsdaten nach dem Binomialmodell passend zum Gerät (keine 10 % „Zahl“ bei 400 Münzwürfen).
- „eine Augenzahl von höchstens 2“ statt „höchstens eine Zwei“.
- Tim/Mia: Wer verliert, hat immer mehr Sechsen. Die Aufgabe prüft so gezielt den Fehler „mehr Treffer = größerer Anteil“.
- Würfelexperiment: erwartete Anzahl als Richtwert.

**Station 2**
- Stabilisierung als langfristige Tendenz formuliert („in der Regel“).
- Simulation: Tabelle „Anfang und Ende“ (nach 10, 100, 1000 Würfen), Vergleich mehrerer Reihen, Obergrenze 5000 sichtbar, Gerätewechsel bewahrt die Reihe.
- Messstand wird gespeichert: Kurve nach dem Neuladen und im Schritt „Beobachtungen auswerten“ wieder sichtbar.
- Eigene Versuchsreihe: veraltete Auswertung wird bei Fehler und Änderung gelöscht.

**Station 3**
- Glücksrad mit sechs gleich großen Feldern 1, 1, 2, 3, 3, 3 als roter Faden bis Station 5.
- Vorher festlegen, was beobachtet wird (Zahl, nicht Feld oder Farbe). Kontexte nennen das Notierte.

**Station 4**
- Inklusives „oder“ (Einstieg, Merkkasten, Exit-Ticket).
- Gegenereignis sprachlich begründen (Lea: „größer als 4“ ↔ „kleiner als 4“).
- Gegenereignis am Rad.

**Station 5**
- Rad 1, 1, 2, 3, 3, 3 ist für die Zahlen kein Laplace-Experiment; neuer Schritt „Felder, Kugeln und Ergebnisse“ mit P(1) = 2/6, P(2) = 1/6, P(3) = 3/6 und Übertrag auf Kugeln und Farben.
- „1 Gewinn unter 5 Losen“ (1/5) gegen „Chance 1 zu 5“ (1/6).

**Station 6**
- Glücksräder: 1. schätzen (unbenotet), 2. begründen (Viertel-/Halbkreis), 3. rechnen – Winkel erst jetzt sichtbar, 4. Abweichung in Prozentpunkten.
- Schnüre: Partnerende wird ausgelost; Rückmeldung aus den eigenen Daten (auch Gleichstand, weitere Versuche); Modellwert ⅔ getrennt.
- Schwein: seltenste und häufigste Lage aus den Daten mit Gleichständen, Modellfrage getrennt, Spielregel aus den Daten geprüft. Tabellen hochkant für Smartphones.
- Merkkasten: Prozentpunkte, Modell und Beobachtung.

**Zusatzstation**
- Neuer Schritt: dieselbe Urne mit und ohne Zurücklegen nebeneinander.
- Nullpfade gestrichelt und als „unmöglich“ markiert. Musterzeichnungen in den Zusatzaufgaben.

**Üben, Abschluss, Navigation**
- Antippen des aktiven Niveaus tauscht die Aufgabe nicht mehr aus.
- Abschluss-Check (weiter 12 Aufgaben, 16 Punkte, ab 8 bestanden): Positionen 2, 10, 12 zweiteilig mit Teilpunkten und Folgefehler; Mengen-Teilpunkt bei genau einem falschen Ergebnis.
- Auswertung mit Knopf „▶ Station k üben“.
- Rückweg aus Merkheft und Zusatzaufgaben zur zuletzt geöffneten Station.
- Lehrkraft-Ansicht speichert getrennt vom Lernfortschritt.
- Speicherstand mit Schema-Version; vorhandene Fortschritte werden migriert.

## Kompetenzmatrix

Lehrplanbezug: M9 (I) LB 8 und M9 (II/III) LB 7, Kompetenzerwartungen laut Lehrkraft wortgleich. Am 21.12.2026 im LehrplanPLUS bestätigt.

| Lernziel | Einstieg | Pflichtübung | Exit-Ticket | Abschlussaufgabe |
|---|---|---|---|---|
| Wiederholung Jgst. 8: Zufallsexperiment, absolute und relative Häufigkeit | St. 1: „Zufall oder nicht?“, Würfelexperiment mit erwarteter Anzahl | St. 1 Üben (4 Aufgaben) | St. 1, 3 Fragen | Pos. 1 (1 P.), Pos. 2 (2 P.) |
| Empirisches Gesetz der großen Zahlen beschreiben | St. 2: Reißnagel, Simulation mit Reihenvergleich | St. 2 Üben (4) | St. 2 | Pos. 3, 4 |
| Ergebnisraum bilden | St. 3: Würfel, Rad 1, 1, 2, 3, 3, 3, zwei Münzen | St. 3 Üben (4) | St. 3 | Pos. 5, 6 |
| Ereignis und Gegenereignis als Teilmengen (inkl. „oder“) | St. 4: Würfel, „oder“, Lea, Rad | St. 4 Üben (4) | St. 4 | Pos. 7, 8 (2 P.) |
| Laplace-Wahrscheinlichkeit benutzen und abgrenzen | St. 5: Laplace oder nicht, Formel, Felder und Kugeln, Gegenereignis, Chance | St. 5 Üben (5) | St. 5 | Pos. 9, 10 (2 P.), 11 |
| Wahrscheinlichkeiten schätzen, begründen, vergleichen | St. 6: Glücksräder, Schnüre, Schwein | St. 6 Üben (4) | St. 6 | Pos. 12 (2 P.) |
| Wiederholung M5/M8: Zählprinzip, Baumdiagramm; Ausblick Jgst. 10: Pfadregeln | Zusatz: zweimal ziehen, Pfadregeln, mit/ohne Zurücklegen | Zusatz Üben (4) | Zusatz | – (freiwillig, nicht im Abschluss) |

Hinweis: Beim Üben bleibt die Niveauwahl frei. Jede Kernkompetenz ist über Einstieg, Exit-Ticket und Abschluss-Check verpflichtend abgedeckt, nicht über die Übungsaufgaben.

## Testprotokoll (17.12.2026)

Ausgeführt: `npm test` (node:test + Playwright 1.63.0, Chromium headless). Ergebnis: **79 von 79 Tests bestanden.**

| Testfall des Auftrags | Testdatei | Ergebnis |
|---|---|---|
| 1 Eingaben 1/200, 1/6, ungültige Werte ohne Versuch, Sollwerte 0 und 1 | bausteine, mathematik | bestanden |
| 2 Kumulative Reihen mit Lücken | stationen12, mathematik | bestanden |
| 3 Genau eine richtige Option; Rad 2/6, 1/6, 3/6 | bausteine, stationen345 | bestanden (dabei 2 gleichwertige Exit-Optionen gefunden und ersetzt) |
| 4 Urnen 3/6 und 4/8; Schnur 99 zu 101, Gleichstand, typischer Verlauf; ⅔ | station6-zusatz | bestanden |
| 5 Schwein 319/117/45/9/10 und 320/117/45/9/9, Fortsetzung | station6-zusatz | bestanden |
| 6 180 zGen-Kombinationen durch Auszählen, Astsummen, Nullpfade, mit/ohne Zurücklegen | station6-zusatz, mathematik | bestanden |
| 7 Niveaus mit festen Startwerten, Text und Abbildung, Zählregeln | mathematik, ueben-abschluss | bestanden |
| 8 Exit 1/3 und 2/3; Abschluss 7/16, 8/16, 16/16; Teilpunkte; Freischaltungen; Originalmaterial | exit-ticket, abschluss, ueben-abschluss | bestanden |
| 9 Wiederaufnahme St. 2 mit Kurve, laufender Check, Karten, WPFG-Links, Reset, blockierter Speicher, Lehrkraft, offline | stationen12, abschluss, speicherung, ueben-abschluss, gestaltung | bestanden |
| 10 Breiten 375, 507, 768, 1024 px; Tastatur; Druck mit/ohne Lösungen | mobil, ueben-abschluss, header | bestanden |

**Nicht möglich bzw. nur eingeschränkt:**
- **Echte iPads und Safari/WebKit:** nicht getestet. Alle Breiten sind in Chromium simuliert.
- **LehrplanPLUS:** aus der Cloud gesperrt, keine Quellenprüfung.
- **Druck:** geprüft wird der Inhalt des Druckbereichs, nicht die gedruckte Seite.
- **Vorlesbarkeit:** geprüft werden Beschriftungen und Textbeschreibungen, nicht ein echter Screenreader.
- Ein bestehender Synchronisationstest zwischen zwei Tabs schlug zweimal unter Last fehl. Ursache: Er las den Speicher in dem Tab, der gerade neu lädt. Der Test liest jetzt über den zweiten Tab (gleicher Speicher); die App war nicht betroffen.
- Nach dem Merge von PR 15 schlug der Abschluss-Durchlauf auf main einmal fehl. Ursache: Der verzögerte Autofokus (50 ms) setzte den Cursor zurück in Teil a), während schon in Teil b) getippt wurde. Die Eingabe landete im falschen Feld. Behoben: Der Fokus wird nicht mehr versetzt, wenn schon ein Feld oder Knopf der Aufgabe aktiv ist. Regressionstest in `ueben-abschluss`.

## Offene Entscheidungen für die Lehrkraft

1. **Lehrplanabgleich:** Kompetenzerwartungen und Lernbereichsnummern (Jgst. 8 und 10 für WPFG I) im Browser auf LehrplanPLUS bestätigen. **Erledigt am 21.12.2026:** M9 (I) LB 8 und M9 (II/III) LB 7 bestätigt; Jgst. 8: I = LB 7, II/III = LB 6; Jgst. 10: I und II/III = LB 5.
2. **Teilpunkte:** Regeln bestätigen (Folgefehler zählt, Mengen-Teilpunkt bei genau einem falschen Ergebnis).
3. **Üben:** Freie Niveauwahl beibehalten oder einen Pflichtmix je Station festlegen.
4. **Modellwerte:** Reißnagel 0,6, Kronkorken 0,38/0,62, Schwein (65/22/9/3/1 %) mit eigenen Klassendaten abgleichen.
5. **Zusatzaufgaben als Pflicht:** Kandidaten, die eine eintönige Pflichtaufgabe ersetzen könnten: St. 3 plus „Schere, Stein, Papier“ (Ω auf zwei Arten), St. 4 plus „Ereignis zu einer Menge finden“, St. 2 standard „Kronkorken-Reihe auswerten“.
6. **Erklärvideos** eintragen und prüfen.
7. **Beta-Freigabe** nach eigener Durchsicht und einem Test auf den Schul-iPads.
