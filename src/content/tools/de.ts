import type { ToolCopy } from "../tools";

export const toolsDe: ToolCopy = {
  ui: {
    title: "Kostenlose Rechner",
    others: "Weitere Rechner",
    note: "Die Zahlen sind ein Beispiel, überschreib sie einfach. Gerechnet wird in deinem Browser: Was du eintippst, wird weder gesendet noch gespeichert.",
    clear: "Beispiel leeren",
    remove: "Entfernen",
    copy: "Ergebnis kopieren",
    copied: "Kopiert",
    how: "So wird gerechnet",
    faq: "Fragen",
    read: "Weiterlesen",
  },
  split: {
    meta: { title: "Kosten aufteilen: Rechner, wer schuldet wem was · Orti", description: "Kostenloser Online-Rechner für Gruppenausgaben: eintragen, wer was bezahlt hat, und sehen, wer wem wie viel schuldet. Ohne Anmeldung." },
    name: "Kosten aufteilen",
    card: "Mehrere Ausgaben, mehrere Personen: Wer zahlt wem wie viel?",
    title: "Rechner: Kosten aufteilen in der Gruppe",
    lead: "Trag ein, wer was bezahlt hat. Der Rechner ermittelt die Anteile und sagt, wer wem wie viel schuldet. Ohne Anmeldung.",
    f: {
      people: "Personen", name: "Name", person: "Person {n}", addPerson: "Person hinzufügen",
      expenses: "Ausgaben", what: "Wofür", amount: "Betrag", paidBy: "Bezahlt von", sharedBy: "Wer ist dabei?", addExpense: "Ausgabe hinzufügen",
      result: "Wer zahlt wem", pay: "{from} zahlt {amount} an {to}", even: "Niemand schuldet jemandem etwas.", total: "Gesamt", paid: "Bezahlt", share: "Anteil",
      example: ["Hotel", "Einkauf", "Taxi"],
    },
    how: [
      { title: "Jede Ausgabe wird geteilt", text: "Eine Ausgabe wird gleichmäßig auf alle verteilt, die darunter markiert sind. War jemand nicht dabei, nimm die Markierung weg; dann zahlt die Person dafür nichts." },
      { title: "Bezahlt minus Anteil", text: "Für jede Person zieht der Rechner den Anteil vom bezahlten Betrag ab. Im Plus bekommt sie Geld zurück, im Minus schuldet sie etwas." },
      { title: "Wenige Zahlungen", text: "Wer am meisten schuldet, zahlt an die Person, die am meisten bekommt, und so weiter. Es sind immer weniger Zahlungen als Personen." },
    ],
    faq: [
      { q: "Brauche ich ein Konto?", a: "Nein. Der Rechner ist kostenlos und läuft im Browser, du musst nichts installieren." },
      { q: "Wird die Liste gespeichert?", a: "Nein. Wenn du die Seite schließt oder neu lädst, ist die Liste weg. Kopiere vorher das Ergebnis und schick es in die Gruppe." },
      { q: "Was, wenn wir in verschiedenen Währungen bezahlt haben?", a: "Rechne vor dem Eintragen alles in eine Währung um, der Rechner addiert die Zahlen so, wie sie sind. In der Orti-App trägst du jede Ausgabe in der Währung ein, in der du bezahlt hast." },
      { q: "Was, wenn laufend neue Ausgaben dazukommen?", a: "Dann ist eine Liste einfacher, in die alle eintragen können. In der Orti-App trägt ein, wer bezahlt hat, auch offline, und die ersten 3 Gruppen, die du erstellst, sind kostenlos." },
    ],
  },
  rent: {
    meta: { title: "Miete aufteilen: Rechner nach Zimmer oder Einkommen · Orti", description: "WG-Miete nach Zimmergröße berechnen oder Miete und Kosten nach Einkommen aufteilen, mit Gemeinschaftsfläche und Doppelzimmer. Ohne Anmeldung." },
    name: "Miete aufteilen",
    card: "WG-Miete nach Zimmergröße oder Miete und Kosten nach Einkommen.",
    title: "Miete aufteilen: nach Zimmergröße oder Einkommen",
    lead: "Verschieden große Zimmer oder verschieden hohe Gehälter? Trag die Miete ein, wähl den Maßstab und sieh, wer wie viel zahlt.",
    f: {
      modes: ["Nach Zimmer", "Nach Einkommen"], total: "Miete und Nebenkosten im Monat", rooms: "Zimmer", room: "Zimmer {n}", size: "Größe (m²)", heads: "Personen", addRoom: "Zimmer hinzufügen",
      shared: "Anteil der Miete für Gemeinschaftsräume (%)", sharedHint: "Küche, Wohnzimmer, Bad: Dieser Teil wird nach Köpfen geteilt, der Rest nach Zimmergröße.",
      people: "Personen", person: "Person {n}", income: "Einkommen im Monat", addPerson: "Person hinzufügen", name: "Name", roomName: "Name", result: "Wer zahlt wie viel", each: "{amount} pro Person",
      example: { total: "1200", incomes: ["3000", "2000"] },
    },
    how: [
      { title: "Nach Zimmergröße", text: "Der Teil für die Gemeinschaftsräume wird durch die Zahl der Personen in der Wohnung geteilt. Der Rest verteilt sich nach Größe auf die Zimmer: Ein doppelt so großes Zimmer trägt davon doppelt so viel." },
      { title: "Zwei Personen in einem Zimmer", text: "Stell die Personenzahl für dieses Zimmer auf 2. Der Zimmeranteil bleibt der für ein Zimmer, bei den Gemeinschaftsräumen zählen beide." },
      { title: "Nach Einkommen", text: "Das Einkommen jeder Person wird durch das gemeinsame Einkommen geteilt. Wer 60 % davon verdient, zahlt 60 % der Miete und Nebenkosten." },
    ],
    faq: [
      { q: "Was ist fairer: Zimmergröße oder Einkommen?", a: "In der WG einigt man sich leichter auf die Zimmergröße, weil niemand sein Gehalt nennen muss. Paare und enge Freunde mit sehr unterschiedlichen Gehältern wählen oft das Einkommen. Entscheidet es gemeinsam, bevor die Zimmer vergeben sind." },
      { q: "Wie viel der Miete entfällt auf Gemeinschaftsräume?", a: "Eine feste Regel gibt es nicht. Die Hälfte ist ein guter Anfang; bei großem Wohnzimmer und kleinen Zimmern darf es mehr sein." },
      { q: "Netto oder brutto?", a: "Beides geht, solange alle dasselbe nehmen. Netto ist näher an dem, was jede Person wirklich ausgeben kann." },
      { q: "Können wir Haushaltskosten genauso aufteilen?", a: "Ja. Rechne sie zur Miete dazu oder teile sie getrennt auf: die Miete nach Zimmer, Strom, Wasser und Internet zu gleichen Teilen." },
    ],
  },
  fuel: {
    meta: { title: "Spritkosten teilen: Rechner pro Person · Orti", description: "Spritkosten für die Fahrt berechnen und auf alle im Auto aufteilen, Maut und Parken inklusive. Kostenlos und ohne Anmeldung." },
    name: "Spritkosten teilen",
    card: "Sprit, Maut und Parken für eine Fahrt, pro Person.",
    title: "Spritkosten teilen: Rechner für die gemeinsame Fahrt",
    lead: "Strecke, Verbrauch und Preis pro Liter eintragen: So siehst du, was die Fahrt kostet und was jede Person zahlt.",
    f: {
      units: [{ id: "metric", label: "L/100 km", distance: "Strecke (km)", consumption: "Verbrauch (L/100 km)", price: "Spritpreis pro Liter", volume: "L", example: ["450", "7", "1,80"] }],
      unitLabel: "Einheit", extras: "Maut und Parken", people: "Personen im Auto, mit Fahrer", round: "Hin und zurück (doppelte Strecke)", driver: "Wer fährt, zahlt auch mit",
      result: "Pro Person", used: "Sprit", fuelCost: "Spritkosten", total: "Gesamt", text: "Sprit {fuel}, Maut und Parken {extras}, gesamt {total}. Pro Person: {each}.",
    },
    how: [
      { title: "Sprit für die Strecke", text: "Strecke mal Verbrauch, geteilt durch 100: So viele Liter braucht das Auto für die Fahrt." },
      { title: "Spritkosten plus Maut", text: "Die Liter werden mit dem Literpreis multipliziert. Maut und Parken kommen dazu." },
      { title: "Geteilt durch alle, die zahlen", text: "Die Summe wird gleichmäßig auf alle im Auto verteilt. Zahlt die Person am Steuer nicht mit, teilen nur die Mitfahrenden." },
    ],
    faq: [
      { q: "Zahlt der Fahrer beim Sprit mit?", a: "Das entscheidet die Gruppe. Manche nehmen ihn aus, weil sein Auto sich abnutzt, andere teilen durch alle. Klärt es vor der ersten Tankfüllung." },
      { q: "Woher weiß ich den Verbrauch?", a: "Die meisten Autos zeigen den Durchschnitt im Bordcomputer. Oder du tankst zweimal voll: Liter der zweiten Füllung durch die gefahrenen Kilometer, mal 100." },
      { q: "Was, wenn jemand nur eine Strecke mitfährt?", a: "Rechnet Hin- und Rückfahrt getrennt, jeweils mit der Zahl der Personen, die dabei waren." },
    ],
  },
};
