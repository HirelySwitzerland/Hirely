# Recruit24 live vorführen – Ablauf zum Mitnehmen

Dauer: etwa 30 Minuten. Alles läuft direkt auf der Website und in der App, ohne Präsentation.

Zwei Wege, Recruit24 zu starten:
- **Firmenlaptop, nichts installieren:** Recruit24 läuft bei GitHub in der Cloud (Codespaces), Sie brauchen nur den Browser. Siehe Abschnitt 0.
- **Eigener Laptop mit Recruit24 auf Q:** Abschnitte 1 und 2.

---

## 0. Firmenlaptop: Recruit24 in GitHub Codespaces

### Einmalig einrichten (am besten 1–2 Tage vorher, ca. 15 Minuten)

1. Auf dem Firmenlaptop in Chrome oder Edge bei **github.com** anmelden.
2. Einstellungen: **github.com/settings/codespaces** öffnen, dort bei „Default idle timeout“ **120** Minuten eintragen und speichern.
   Sonst stoppt Recruit24 nach 30 Minuten ohne Tippen, womöglich mitten in der Vorführung.
3. **github.com/Recruit24Switzerland/Recruit24** öffnen.
   - Links oben im Branch-Menü **claude/determined-archimedes-tc8a82** wählen.
   - Grüner Knopf **Code** → Reiter **Codespaces** → **Create codespace on claude/…**
4. Es öffnet sich ein Editor im Browser. Beim ersten Mal richtet sich Recruit24 selbst ein, das dauert **5–10 Minuten**. Einfach warten.
5. Unten im Terminal erscheint:
   `Recruit24 laeuft:  https://….app.github.dev/login`
   Diesen Link öffnen (Strg + Klick) und als **Lesezeichen speichern**.
6. Die drei Beispiel-Unterlagen auf den Laptop laden: auf GitHub im Ordner `demo/` die Dateien `Lebenslauf-Max-Muster.txt`, `Arbeitszeugnis-Max-Muster.txt` und `Motivationsschreiben-Max-Muster.txt` öffnen und jeweils rechts oben auf **Download raw file** klicken.
7. Einmal den ganzen Durchlauf (Teil B) üben. Testen Sie das unbedingt im Firmennetz. Falls die Firma GitHub-Seiten blockiert, nehmen Sie den Hotspot Ihres Handys.

### Am Tag, 15 Minuten vor dem Termin

1. **github.com/codespaces** öffnen und den Recruit24-Codespace anklicken. Er startet in etwa 1 Minute, Recruit24 startet automatisch mit.
2. Frische Demo-Daten: im Editor unten im Terminal-Bereich auf **+** (neues Terminal) klicken, `npm run db:seed` eintippen, Enter.
3. Den Editor-Tab offen lassen (im Hintergrund).
4. **Fenster A – HR:** das Lesezeichen öffnen, anmelden mit `demo@recruit24.ch` / `Recruit24-Demo-2026`.
5. **Fenster B – Bewerber:** ein zweites, normales Browserfenster mit derselben Adresse, aber am Ende `/careers/helvetic-engineering` statt `/login`.
   Hier kein privates Fenster nehmen, sonst verlangt GitHub dort eine Anmeldung.
6. Weiter mit Punkt 5 und 6 von Abschnitt 2, dann Teil A.

Nach der Vorführung stoppt der Codespace von selbst. Sofort stoppen geht über **github.com/codespaces** → „…“ → **Stop codespace**.

---

## 1. Am Vorabend (10 Minuten)

1. Im Ordner `Q:\hirely` die neueste Version holen: `git pull`
2. Doppelklick auf **Recruit24-Vorfuehrung.bat**
   - Frage „Demo-Daten zurücksetzen?“ mit **J** beantworten.
   - 1 bis 3 Minuten warten, bis sich der Browser öffnet.
3. Einmal anmelden und den Durchlauf unten (Teil B) komplett üben.
4. Fenster schliessen.

## 2. Am Tag, 15 Minuten vor dem Termin

1. Doppelklick auf **Recruit24-Vorfuehrung.bat**, wieder **J** (frische Daten), Fenster offen lassen.
2. **Fenster A – HR** (normales Chrome-Fenster):
   - `http://localhost:3000/login`
   - Benutzername `Demo`, Passwort `demo` (oder E-Mail `demo@recruit24.ch`, Passwort `Recruit24-Demo-2026`)
   - Sie sind dann „Sandra Keller, Leiterin HR“ und dürfen alles sehen.
3. **Fenster B – Bewerber** (privates Fenster: Strg + Umschalt + N):
   - `http://localhost:3000/careers/helvetic-engineering`
4. Unterlagen bereitlegen: im Ordner `Q:\hirely\demo\` die Dateien `Lebenslauf-Max-Muster.txt`, `Arbeitszeugnis-Max-Muster.txt` und `Motivationsschreiben-Max-Muster.txt`
5. Am Beamer: in beiden Fenstern mit Strg + Plus auf 110–125 % vergrössern.
6. Benachrichtigungen am Laptop ausschalten (Windows: „Nicht stören“).
7. **Ton einschalten** und kurz testen: Die KI spricht im Interview mit ElevenLabs-Stimme, und Roman Eglis Telefon-Aufnahme soll man hören.

---

## Teil 0 – Einstieg mit der Website (3 Min.)

Fenster A, noch vor dem Anmelden: `http://localhost:3000` (oder `recruit24.ch`, sobald die Website online ist).
- Vollbild mit **F11**, dann **langsam scrollen**. Die Kamera fliegt über die Altstadt bis zu Sandra, taucht durch Bildschirme und Handys und erzählt eine ganze Bewerbung – von Sonntagabend bis zum Handschlag am Donnerstag.
- Beim Datenwürfel und beim Telefon kurz anhalten: Rechts sieht man, was Recruit24 in dem Moment tut.
- Einstiegssatz zur Startseite: „Recruiting rund um die Uhr – automatisiert. Ihr Team gewinnt Zeit für das Wichtige und entscheidet im Büro oder unterwegs auf dem Handy.“
- Satz zur Geschichte: „Max bewirbt sich am Sonntagabend um 21:14 Uhr. Am Montagmorgen muss Sandra nur noch entscheiden.“
- Weiter scrollen: die **drei Versprechen** (rund um die Uhr, mehr Zeit für Wichtiges, überall erreichbar), **Für wen** (Reiter «Personalvermittler & Headhunter» anklicken, wenn Vermittler im Raum sind), **Funktionen**, **Zeugnisse** (Beispielzeugnis mit Note 5.5 und darunter, was die Formulierungen bedeuten) und **Auf dem Handy** mit echten Bildschirmen der App. Satz: „Sandra lädt Max aus dem Zug ein – mit einem Tipp.“
- **Rechner** (oben im Menü «Ersparnis»): Zuerst die drei Studienzahlen. Satz: „58 % der Arbeitnehmenden in der Schweiz verlieren ganz das Interesse, wenn der Bewerbungsprozess zu lange dauert – und heute dauert es im Schnitt 20 Tage bis zum Vorstellungsgespräch.“
- Darunter der Rechner: das Gegenüber nach Bewerbungen pro Monat fragen und den Regler einstellen. Bei «Kosten einer HR-Stunde» CHF 65 lassen (Medianlohn HR-Fachperson plus Sozialabgaben) oder den Wert der Firma nehmen. Satz: „Rund CHF 21’000 im Jahr an HR-Zeit – und fast zwei Wochen schneller beim Vorstellungsgespräch. Wir rechnen dabei vorsichtiger als die LinkedIn-Studie.“
- Wenn jemand nachfragt: **«So rechnen wir – Schritt für Schritt»** aufklappen und mit **Annahmen anpassen** die Minuten gemeinsam ändern. **«Und was kostet eine offene Stelle?»** nur bei Interesse aufklappen.
- Eigene Seiten je Publikum: **recruit24.ch/personalberatung** für Vermittler und Headhunter, **recruit24.ch/hr-abteilung** für Firmen. Oben schaltet ein Umschalter zwischen beiden um. Bei Vermittlern lieber direkt dort starten.
- Für Gäste aus der Romandie: oben rechts **FR** – die Website auf Französisch (recruit24.ch/fr), mit eigenem Demo-Formular. Ehrlich sagen: Alles, was Bewerbende sehen, ist auf Französisch; die App fürs Team ist noch auf Deutsch.
- Danach oben auf **Anmelden** und weiter mit Teil A.

Am besten in Chrome oder Edge. Auf dem Handy und mit „Bewegung reduzieren“ zeigt die Website eine ruhigere Version.

---

## Teil A – Einstieg: Was HR am Morgen sieht (2 Min.)

Fenster A, **Übersicht**:
- Oben: Zu prüfen, neue Bewerbungen, offene Stellen, **gesparte HR-Zeit**.
- „**Wartet auf Ihren Entscheid**“: Nur Personen, die fertig geprüft und befragt sind – mit „6/6 Anforderungen erfüllt“.
- Rechts: **Nächste Gespräche** und „**Braucht Ihre Hilfe**“ (z. B. jemand war am Telefon nicht erreichbar).
- Runterscrollen: Grafiken (Bewerbungen pro Woche, Stufen pro Stelle, Quellen).

Satz: „Ihr HR-Team sieht morgens sofort, wo es gebraucht wird. Den Rest hat Recruit24 erledigt.“

---

## Teil B – Live-Durchlauf: von der Bewerbung bis zum Termin (10 Min.)

### Als Bewerber (Fenster B)

1. Auf **Servicetechniker/in 80–100%** klicken.
2. Formular ausfüllen:
   - Vorname `Max`, Nachname `Muster` – genau so, denn die Begrüssung ist für diesen Namen aufgenommen
   - E-Mail **jedes Mal neu**, z. B. `max.muster1@example.ch`, beim nächsten Mal `max.muster2@…`
   - Telefon `+41 79 123 45 67`, Wohnort `8400 Winterthur`
   - Lebenslauf: die Datei `Lebenslauf-Max-Muster.txt`
   - Weitere Unterlagen: `Arbeitszeugnis-Max-Muster.txt` und `Motivationsschreiben-Max-Muster.txt` (beide zusammen auswählen, Strg gedrückt halten)
   - Beide Fragen mit **Ja**, die zwei Pflicht-Häkchen setzen
   - **Bewerbung absenden**
3. Das Bewerberportal öffnet sich. Erklären: „Recruit24 prüft jetzt den Lebenslauf gegen die Anforderungen der Stelle.“
   - **Nichts anklicken, einfach warten.** Nach etwa 10 Sekunden erscheint von selbst **Vorabgespräch starten**.
4. **Vorabgespräch starten** → **Im Browser durchführen**.
5. Die KI stellt sich als KI vor **und spricht dabei mit natürlicher Stimme**. Das Lautsprecher-Symbol unten links schaltet den Ton ein und aus. Ist er aus, einmal draufklicken: Die letzte Frage wird dann nochmals gesprochen. Antworten eintippen und mit Enter senden:

   | Die KI fragt nach … | Antwort |
   |---|---|
   | Einverständnis zur Aufnahme | `Ja, das ist in Ordnung.` |
   | Führerausweis Kategorie B | `Ja, ich habe den Führerausweis Kategorie B.` |
   | Pikettdienst | `Ja, Pikettdienst ist für mich kein Problem.` |
   | Was Sie an der Stelle interessiert | `Ich arbeite seit fünf Jahren im Aussendienst, mache Fehlerdiagnosen direkt beim Kunden und mag den Kontakt mit Menschen.` |
   | Aufgaben bei Kardex AG / eine schwierige Störung / Führung | 1–2 ganze Sätze, z. B. `Ich habe Lagerlifte gewartet und Störungen an der Steuerung behoben, meist allein beim Kunden.` |
   | Ab wann verfügbar | `Ab dem 1. Januar.` |
   | Kündigungsfrist | `Drei Monate.` |
   | Lohnvorstellung | `Etwa 86'000 Franken.` |
   | Noch Fragen? | `Nein, danke.` |

   Tipps:
   - Bei sehr kurzen Antworten fragt die KI einmal nach. Das ist gewollt, also ruhig zeigen.
   - In Chrome kann man auch mit dem Mikrofon-Knopf sprechen.
   - Am Ende steht: „Vielen Dank – Ihr Vorabgespräch ist abgeschlossen.“
   - Sie müssen nicht warten, bis die KI fertig gesprochen hat: Beim Senden der Antwort hört sie auf.

### Als HR (Fenster A)

6. Oben rechts zeigt die **Glocke** innert 20 Sekunden eine neue Zahl (oder gleich F5 drücken). Klicken:
   „**Neue Bewerbung bereit zur Prüfung: Max Muster** – erfüllt 7 von 7 Anforderungen“ → anklicken.
7. Im Profil zeigen:
   - **Zusammenfassung**, darunter Verfügbar ab, Kündigungsfrist, Lohnvorstellung. Alles kommt aus dem Interview, niemand musste etwas abtippen.
   - Runterscrollen: **jede Anforderung mit Beleg** – aus Lebenslauf, Arbeitszeugnis, Anschreiben, Formular oder Interview.
   - Bei «Erfahrung mit Kundenschulungen» auf **«Z. 11 ↗»** klicken: Der Reiter **Unterlagen** öffnet das Arbeitszeugnis, die Stelle ist markiert. Satz: „Diese Anforderung steht nicht im Lebenslauf – Recruit24 hat sie im Zeugnis gefunden und zeigt genau, wo.“
   - Reiter **KI-Interview**: das ganze Gespräch als Text.
   - Oben rechts **Dossier als PDF**: das Kurzprofil für Linienvorgesetzte oder Kunden. Auf **Anonymisiert** klicken – Name, Kontakt, Wohnort und Arbeitgeber verschwinden, auch in Zitaten. Satz für Vermittler: „Das schicken Sie dem Kunden als ersten Vorschlag. Mit einem Klick auf «Als PDF speichern» haben Sie die Datei.“ Danach mit **Zum Profil** zurück.
8. **Zum Gespräch einladen** → Gesprächsleitung, Dauer und Ort sind schon ausgefüllt → **Terminlink senden**.

### Wieder als Bewerber (Fenster B)

9. Unter „Ihr Vorabgespräch ist abgeschlossen“ auf **Zurück zu Ihrer Bewerbung** klicken → **Gesprächstermin wählen** → Tag und Uhrzeit anklicken → **Termin bestätigen**.

### Abschluss (Fenster A)

10. Links **Gespräche**: Der Termin mit Max Muster steht im Kalender.

Satz: „Das waren 10 Minuten Arbeit für die KI und 2 Klicks für HR. Entschieden hat ein Mensch.“

---

## Teil C – Rundgang durch alle Funktionen (10–15 Min.)

Alles in Fenster A, Menü links von oben nach unten.

**Stellen**
- **Neue Stelle**: Titel `Elektroinstallateur/in EFZ`, Ort `Winterthur`, Pensum `100%`, Erfahrung `2+ Jahre`, Ausbildung `EFZ Elektroinstallateur`, Skills `NIV, Schemas lesen`, bei Stichworten z. B. `Installationen in Neubauten` / `Führerausweis B` / `Team von 8 Personen`.
- **Mit KI schreiben**: Das Inserat entsteht aus den Stichworten.
- **Weiter zu den KI-Kriterien**: Muss- und Wunschkriterien sind schon vorgeschlagen. Dann **Fragen von der KI vorschlagen lassen** und ein paar Vorschläge anklicken. Danach **KI-Kriterien speichern**.
- Reiter **Interview-Ablauf**: jeder Schritt des KI-Interviews, Wenn-dann-Regeln, **Interview testen**.
- Eine offene Stelle öffnen (z. B. **Servicetechniker/in**) → Reiter **Veröffentlichen**: eigener Bewerbungs-Link für LinkedIn, Indeed, jobs.ch und jobup.ch, Inserat-Text zum Kopieren, Google-Jobsuche automatisch. Die Zahlen zeigen, wie viele Bewerbungen von wo kommen.
- Satz: „Egal wo die Stelle steht – beworben wird bei Recruit24, und Sie sehen, welcher Kanal sich lohnt.“

**Kandidierende**
- Stufen als Reiter oben, Balken = erfüllte Anforderungen.
- **Board**: Personen per Maus in die nächste Stufe ziehen.
- Zurück zu **Liste**, zwei Personen anhaken → **Vergleichen**.
- **Hinzufügen**: einzeln oder per CSV (z. B. nach einer Jobmesse).

**Arbeitszeugnis mit Note**
- In der **Liste** steht bei allen die Spalte **Zeugnis** (auch im **Board** und beim **Vergleichen**). Die Demo zeigt die ganze Spanne von 6 bis 4; abgesagt ist **Florian Bär** mit 3 («hat sich stets bemüht»), zu finden über den Reiter **Abgesagt** oben in der Liste.
- **Kandidierende** → **Lukas Meier**: oben steht «Zeugnis 6», in der Übersicht die Karte **Arbeitszeugnisse** mit Leistung, Verhalten und Schluss.
- Zum Vergleich **Manuela Steiner** (4.5): Recruit24 zeigt, dass «zur vollen Zufriedenheit» ohne «stets» nur befriedigend ist und dass die Kollegen vor den Vorgesetzten genannt werden.
- Auf **Z. 16 ↗** klicken: Der Satz ist direkt im Zeugnis markiert.
- Satz: „Recruit24 liest die Zeugnissprache und gibt eine Note von 1 bis 6 – mit jedem Satz, auf dem sie beruht. Entscheiden tun Sie.“

**Schweiz-Check: Bewilligung, Abschlüsse, frühester Eintritt**
- **Nicole Wenger** (Servicetechniker/in): wohnt in Konstanz. Recruit24 erkennt die Grenzgängerbewilligung G mit den Hinweisen (Quellensteuer, Meldung beim Kanton) und ordnet den deutschen Gesellenbrief als «vergleichbar mit EFZ» ein – die Anforderung «Grundausbildung (EFZ)» ist damit erfüllt.
- **Lukas Meier**: frühester Eintritt **1. März 2027** bei drei Monaten Kündigungsfrist – genannt hat er den 1. Januar. Recruit24 merkt den Widerspruch und schlägt vor nachzufragen.
- **James Whitfield**: Kurzaufenthaltsbewilligung L – «Bitte klären», weil sie befristet ist.
- Beim **Vergleichen** stehen frühester Eintritt, Bewilligung und höchster Abschluss nebeneinander.
- Satz: „Was Sie heute von Hand nachschauen – Bewilligung, ausländische Abschlüsse, Kündigungsfrist –, steht bei jeder Bewerbung schon da.“

**Hörprobe: so klingt ein Telefoninterview**
- **Kandidierende** → **Roman Egli** → Reiter **KI-Interview** → oben **Aufnahme des Gesprächs** abspielen (2:44 Minuten).
- Rechts läuft das Transkript mit, die Zeitangaben passen zur Aufnahme. Links stehen die wichtigsten Antworten, die Recruit24 daraus gezogen hat.
- Satz: „So klingt das Vorabgespräch am Telefon – rund um die Uhr, für jede Bewerbung. HR liest danach nur noch das Ergebnis.“
- Ehrlich bleiben, falls gefragt: Die Aufnahme ist ein Beispiel, mit ElevenLabs-Stimmen erzeugt. Echte Anrufe laufen über eine Schweizer Telefonnummer (Twilio).

**Gespräche**
- Gebuchte Termine, „Braucht Ihre Hilfe“ mit **Erneut anrufen** oder **Browser-Link senden**.
- **Meine Verfügbarkeit**: Zeiten, an denen gebucht werden darf.

**Talent-Pool**
- Suche in normaler Sprache, z. B. `Elektrotechnik Ostschweiz`. Es erscheinen nur Personen, die eingewilligt haben.

**KI-Assistent** (oder oben rechts „Recruit24 fragen“)
- `Wer wartet auf einen Entscheid?`
- `Fasse die drei neuesten Bewerbungen zusammen.`
- `Schreibe eine E-Mail an Lukas Meier mit Einladung zum Gespräch.`
- Satz: „Er sieht nur, was Ihre Rolle sehen darf, und er schlägt nur vor.“

**Automationen**
- Reiter **Abläufe**: Standard-Vorprüfung Schritt für Schritt (warten, CV prüfen, einladen, erinnern).
- Reiter **Nachrichtenvorlagen**: jede E-Mail/SMS anpassbar, pro Sprache.
- Reiter **Postausgang**: jede gesendete Nachricht ist sichtbar.
- Satz: „Automationen können nie absagen, auswählen oder einstellen.“

**Auswertungen**
- Gesparte HR-Zeit, Tage bis zur Einstellung, Quellen; oben nach Zeitraum und Stelle filtern.

**Integrationen**
- ATS (Personio, Workday, SAP …), Kalender, E-Mail/SMS, REST-API.

**Einstellungen**
- **Benutzer**: Team einladen. **Rollen & Rechte**: wer was darf.
- **Datenschutz**: Aufbewahrungsfrist, Einwilligungen. **Protokoll**: jede Aktion mit Person und Zeit.
- **KI-Einstellungen**: die Grundsätze der KI.

**Handy-Ansicht**
- F12 drücken, dann Strg + Umschalt + M und oben ein iPhone wählen. Recruit24 passt sich an, unten erscheint das Menü. Danach wieder F12.

---

## Nicht zeigen

- **Einstellungen → Abrechnung** und **Verbrauch & Kosten** (dort stehen Preise).

## Wenn etwas hängt

- **Seite lädt nicht:** F5. Beim Interview bleiben die Antworten gespeichert.
- **Einladung zum Interview kommt nicht:** 20 Sekunden warten, dann F5. Sonst in Fenster A das Profil von Max öffnen und oben **KI-Interview** klicken.
- **Max Muster klappt gar nicht:** Profil von **Roman Egli** (Servicetechniker/in, fertig geprüft) zeigen. Es enthält dieselben Inhalte.
- **„Sie haben sich bereits auf diese Stelle beworben“:** Die E-Mail-Adresse wurde schon benutzt. Zurück zur Karriereseite und eine neue Adresse verwenden (`max.muster3@…`).
- **Ganz neu starten:** Fenster schliessen und **Recruit24-Vorfuehrung.bat** wieder starten, dabei **J** wählen.
- **Codespaces – Seite zeigt einen GitHub-Fehler oder lädt nicht:** Der Codespace ist eingeschlafen. **github.com/codespaces** öffnen, Codespace anklicken, 1 Minute warten, dann F5.
- **Codespaces – Recruit24 neu starten:** Im Terminal, in dem Recruit24 läuft, Strg + C drücken, dann `bash .devcontainer/start.sh` eintippen und Enter.

## Ehrlich bleiben, falls gefragt

- **Telefonanrufe** sind in der Demo simuliert. Echte Anrufe brauchen eine Schweizer Nummer (Twilio).
- **ATS-Anbindungen** sind vorbereitet und werden mit den Zugangsdaten des Kunden eingerichtet.
- **Zeugnis-Note** ist eine Einschätzung nach der üblichen Zeugnissprache, keine amtliche Note. In der Schweiz müssen Zeugnisse wahr und wohlwollend sein; versteckte Codes sind eigentlich nicht erlaubt. In der Demo rechnen feste Regeln, mit Claude-Schlüssel prüft Claude zusätzlich und liest auch Scans und Fotos.
- Ohne KI-Schlüssel nutzt die Demo eine eingebaute Test-KI. Mit Schlüssel (Claude oder OpenAI) werden die Texte noch natürlicher.
- **Sandra und Max** auf der Website sind erfundene Personen. Bilder und Kamerafahrten sind mit KI erstellt (Higgsfield).
- **LinkedIn und Indeed:** Beworben wird über den Link auf die Recruit24-Stellenseite. Bewerben direkt in LinkedIn („Easy Apply“) braucht eine offizielle Partnerschaft – das kommt später.
