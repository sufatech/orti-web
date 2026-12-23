import type { SituationCopy } from "@/content/situations";
import type { Situation } from "@/content/guide-slugs";

const t = {
  splitAlt: "Orti beim Aufteilen (auf Englisch): Gleich, Betrag und Prozent, wer dabei ist, und der Anteil jeder Person",
  payAlt: "Orti beim Erfassen einer Zahlung (auf Englisch): wer, an wen, wie viel",
  payStep: "Überweise oder zahl bar. Dann trägst du es in Orti ein, und die Schuld ist weg.",
  scanText: "Tipp den Betrag ein oder scanne den Beleg: Betrag, Kategorie und Datum füllen sich von selbst aus.",
  noApp: "Kein Problem, trag die Person mit ihrem Namen in die Gruppe ein. Später kann sie per Link, QR-Code oder 6-stelligem Code beitreten und ihren Namen übernehmen.",
  offline: "Kein Problem. Orti funktioniert auch offline, du gibst deine Ausgaben einfach weiter ein.",
  noMoney: "Nein. Orti bewegt kein Geld. Du überweist oder zahlst bar und trägst es danach in der App ein.",
};
const noMoneyQ = "Überweist Orti das Geld selbst?";

export const situationsDe: Record<Situation, SituationCopy> = {
  tatil: {
    title: "Der Urlaub ist vorbei. Das Abrechnen auch.",
    lead: "Urlaubskosten teilen, ohne Zettel und Tabelle: Wer Hotel, Sprit oder Abendessen bezahlt, trägt es ein, und Orti teilt auf. Zu Hause steht fest, wer wem wie viel zahlt.",
    stepsTitle: "Reisekosten aufteilen in vier Schritten",
    steps: [
      { image: "06-invite-preview", alt: "Einladungsbildschirm von Orti (auf Englisch): Beitritt zur Gruppe „Lisbon Trip“ mit einem der Namen", title: "Gruppe erstellen, Namen eintragen", text: "Deine Freunde müssen die App nicht laden. Sie können später per Link, QR-Code oder 6-stelligem Code beitreten und ihren Namen übernehmen." },
      { image: "04-add-expense", alt: "Ausgabe hinzufügen in Orti (auf Englisch): Betrag, Kategorie und Aufteilung", title: "Wer zahlt, trägt es ein", text: t.scanText },
      { image: "03-group-detail", alt: "Gruppenansicht in Orti (auf Englisch): Ali schuldet dir 160 $", title: "Wer wem was schuldet, ist immer sichtbar", text: "Nach jeder Ausgabe wird neu gerechnet. Auch mitten in der Reise muss niemand rätseln." },
      { image: "03b-group-settled", alt: "Gruppenansicht in Orti (auf Englisch): abgerechnet", title: "Zu Hause mit wenigen Zahlungen abrechnen", text: "Orti löst den Knoten. Überweist oder zahlt bar, tragt es ein, fertig." },
    ],
    factsTitle: "Was im Urlaub dazwischenkommt",
    facts: [
      { title: "Wenn ihr im Ausland seid", text: "Gib jede Ausgabe in der Währung ein, in der du bezahlt hast. Orti kennt mehr als 30 Währungen." },
      { title: "Wenn es kein Netz gibt", text: "Auf der Hütte, auf dem Boot, im Flugzeug: Ausgaben kannst du auch ohne Internet eintragen." },
      { title: "Wenn ihr eine Urlaubskasse habt", text: "Alle zahlen vorab etwas ein, und kleine Ausgaben gehen davon ab. In Orti gibt es dafür die gemeinsame Kasse." },
      { title: "Wenn nicht alle überall dabei sind", text: "Nur zwei waren auf der Bootstour? Teilt diese Ausgabe unter denen, die dabei waren: gleich, nach Betrag oder nach Prozent." },
    ],
    readTitle: "Vor der Abfahrt lesen",
    readText: "Fünf kurze Ratgeber: eine Checkliste, Entscheidungstabellen und Beispiele mit echten Zahlen.",
    faqTitle: "Fragen zum Urlaub",
    faq: [
      { q: "Was ist, wenn wir im Ausland in einer anderen Währung zahlen?", a: "Du gibst jede Ausgabe in der Währung ein, in der du bezahlt hast. Orti kennt mehr als 30 Währungen." },
      { q: "Was passiert ohne Netz?", a: t.offline },
      { q: "Was ist, wenn jemand die App nicht lädt?", a: t.noApp },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  ev: {
    title: "Monatsende, und niemand muss dem Geld hinterherlaufen.",
    lead: "WG-Kosten teilen: Miete, Strom, Internet, Einkauf. Wer bezahlt, trägt es ein, Orti teilt auf, und am Monatsende steht fest, wer wem wie viel zahlt.",
    stepsTitle: "WG-Kosten abrechnen in vier Schritten",
    steps: [
      { image: "02-groups", alt: "Gruppenübersicht in Orti (auf Englisch): Lisbon Trip, Flatmates und Friday Dinner", title: "Eine Gruppe für die WG erstellen", text: "Trag deine Mitbewohner mit Namen ein. Wer mag, tritt später per Link, QR-Code oder 6-stelligem Code bei." },
      { image: "04-add-expense", alt: "Ausgabe hinzufügen in Orti (auf Englisch): Betrag, Kategorie und Aufteilung", title: "Wer die Rechnung zahlt, trägt sie ein", text: t.scanText },
      { image: "04b-split", alt: t.splitAlt, title: "Anpassen, wenn die Anteile nicht gleich sind", text: "Sind die Zimmer unterschiedlich groß oder war jemand den Monat über weg, teilt ihr nach Betrag oder Prozent." },
      { image: "07-record-payment", alt: t.payAlt, title: "Am Monatsende zahlen und eintragen", text: t.payStep },
    ],
    factsTitle: "Was in der WG dazwischenkommt",
    facts: [
      { title: "Wenn die Zimmer nicht gleich sind", text: "Teilt die Miete nach Betrag oder Prozent, dann kennen alle ihren Anteil von Anfang an." },
      { title: "Wenn der Kassenbon lang ist", text: "Scanne ihn; Betrag, Kategorie und Datum füllen sich von selbst aus." },
      { title: "Wenn jemand einzieht", text: "Trag die neue Person mit Namen ein. Ihr müsst nicht warten, bis sie die App hat; sie kann später beitreten und ihren Namen übernehmen." },
      { title: "Wenn die WG nicht deine einzige Gruppe ist", text: "WG, Urlaub, Freunde: Die ersten 3 Gruppen, die du erstellst, sind kostenlos." },
    ],
    readTitle: "Lest es zusammen in der WG",
    readText: "Fünf kurze Ratgeber: Nebenkosten, Einkauf, Miete, Umzug und Kaution.",
    faqTitle: "Fragen aus der WG",
    faq: [
      { q: "Was ist, wenn meine Mitbewohner die App nicht laden?", a: t.noApp },
      { q: "Müssen wir die Miete gleichmäßig teilen?", a: "Nein. Jede Ausgabe lässt sich gleichmäßig, nach Betrag oder nach Prozent teilen." },
      { q: "Wie viele Ausgaben und Personen sind möglich?", a: "So viele ihr wollt. Auch in der kostenlosen Version sind Ausgaben und Personen unbegrenzt." },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  arkadas: {
    title: "Die Rechnung kommt. Die Stimmung bleibt.",
    lead: "Die Rechnung unter Freunden teilen: Essen am Freitag, das gemeinsame Geschenk, der Kaffee. Wer bezahlt, trägt es ein, Orti teilt auf. So sammeln sich keine kleinen Schulden an.",
    stepsTitle: "Rechnung teilen in vier Schritten",
    steps: [
      { image: "11-receipt-scan", alt: "Ausgabe hinzufügen in Orti (auf Englisch): Kategorie Lebensmittel, gleich auf vier Personen geteilt", title: "Beleg scannen, wenn die Rechnung kommt", text: "Betrag, Kategorie und Datum füllen sich von selbst aus. Oder du tippst sie ein." },
      { image: "04b-split", alt: t.splitAlt, title: "Gleich oder nach Bestellung?", text: "Gleich, Betrag oder Prozent: Nehmt, was zum Tisch passt." },
      { image: "14-friend-detail", alt: "Freundesansicht in Orti (auf Englisch): drei gemeinsame Gruppen mit Ali, er schuldet dir 190,65 $", title: "Sehen, wie es mit wem steht", text: "Dein Stand mit einer Person, über alle gemeinsamen Gruppen, auf einem Bildschirm." },
      { image: "07-record-payment", alt: t.payAlt, title: "Eintragen, sobald gezahlt ist", text: t.payStep },
    ],
    factsTitle: "Was unter Freunden dazwischenkommt",
    facts: [
      { title: "Wenn nicht alle dasselbe gegessen haben", text: "Teilt die Rechnung nach Betrag, dann zahlt das teure Gericht, wer es bestellt hat." },
      { title: "Wenn immer dieselbe Person zahlt", text: "Tragt jede Zahlung ein und lasst die Zahlen sagen, wer in Vorleistung ist." },
      { title: "Wenn Nachfragen unangenehm ist", text: "Es gibt fertige Erinnerungen in sechs Tonlagen, von höflich bis förmlich. Vor dem Senden kannst du sie anpassen." },
      { title: "Wenn die Schulden ein Knoten sind", text: "Orti bringt die Schulden der Gruppe auf möglichst wenige Zahlungen und sagt, wer wem was schickt." },
    ],
    readTitle: "Lesen, bevor ihr euch an den Tisch setzt",
    readText: "Fünf kurze Ratgeber: fertige Nachrichten, Entscheidungstabellen und Beispiele mit echten Zahlen.",
    faqTitle: "Fragen aus dem Freundeskreis",
    faq: [
      { q: "Was ist, wenn Freunde die App nicht laden?", a: t.noApp },
      { q: "Müssen wir die Rechnung gleichmäßig teilen?", a: "Nein. Jede Ausgabe lässt sich gleichmäßig, nach Betrag oder nach Prozent teilen." },
      { q: "Was passiert ohne Netz?", a: t.offline },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
};
