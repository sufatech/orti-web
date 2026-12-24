import type { ToolCopy } from "../tools";

export const toolsIt: ToolCopy = {
  ui: {
    title: "Calcolatori gratuiti",
    others: "Altri calcolatori",
    note: "I numeri sono un esempio: scrivici sopra i tuoi. Il calcolo avviene nel tuo browser; quello che scrivi non viene inviato né salvato.",
    clear: "Cancella l'esempio",
    remove: "Togli",
    copy: "Copia il risultato",
    copied: "Copiato",
    how: "Come si calcola",
    faq: "Domande",
    read: "Continua a leggere",
  },
  split: {
    meta: { title: "Dividere le spese online: calcolatore gratuito · Orti", description: "Dividere le spese tra amici online: scrivi chi ha pagato cosa e scopri chi deve quanto a chi, con pochi pagamenti. Senza registrazione." },
    name: "Dividere le spese online",
    card: "Più spese, più persone: chi paga chi, e quanto.",
    title: "Dividere le spese tra amici: calcolatore online",
    lead: "Scrivi chi ha pagato cosa. Il calcolatore trova la quota di ogni persona e ti dice chi deve quanto a chi. Senza registrazione.",
    f: {
      people: "Persone", name: "Nome", person: "Persona {n}", addPerson: "Aggiungi una persona",
      expenses: "Spese", what: "Per cosa", amount: "Importo", paidBy: "Ha pagato", sharedBy: "Chi partecipa?", addExpense: "Aggiungi una spesa",
      result: "Chi paga chi", pay: "{from} paga {amount} a {to}", even: "Nessuno deve niente a nessuno.", total: "Totale", paid: "Pagato", share: "Quota",
      example: ["Hotel", "Spesa", "Taxi"],
    },
    how: [
      { title: "Ogni spesa si divide", text: "Una spesa si divide in parti uguali tra le persone selezionate sotto. Se qualcuno non c'era, togli la selezione: per quella spesa non paga nulla." },
      { title: "Pagato meno quota", text: "Da quello che ogni persona ha pagato si toglie la sua quota. Sopra lo zero deve ricevere, sotto lo zero deve pagare." },
      { title: "Pochi pagamenti", text: "Chi deve di più paga chi deve ricevere di più, e così via. I pagamenti sono sempre meno delle persone." },
    ],
    faq: [
      { q: "Serve un account?", a: "No. Il calcolatore è gratuito e si apre nel browser, senza installare niente." },
      { q: "La lista viene salvata?", a: "No. Se chiudi o ricarichi la pagina, la lista sparisce. Prima copia il risultato e mandalo al gruppo." },
      { q: "E se abbiamo pagato in valute diverse?", a: "Converti tutto in una sola valuta prima di scrivere; il calcolatore somma i numeri così come sono. Nell'app Orti inserisci ogni spesa nella valuta in cui hai pagato." },
      { q: "E se le spese continuano?", a: "Allora è più comoda una lista a cui tutti possono aggiungere. Nell'app Orti chi paga aggiunge la spesa, anche offline, e i primi 3 gruppi che crei sono gratis." },
    ],
  },
  rent: {
    meta: { title: "Dividere affitto e spese in base allo stipendio · Orti", description: "Dividi l'affitto in base alla stanza, o affitto e spese di coppia in base allo stipendio. Gratis, senza registrazione, nel tuo browser." },
    name: "Dividere l'affitto",
    card: "In base alla stanza, oppure affitto e spese in base allo stipendio.",
    title: "Dividere l'affitto: in base alla stanza o allo stipendio",
    lead: "Stanze diverse o stipendi diversi? Scrivi l'affitto, scegli il criterio e guarda quanto paga ogni persona.",
    f: {
      modes: ["Per stanza", "Per stipendio"], total: "Affitto e bollette al mese", rooms: "Stanze", room: "Stanza {n}", size: "Superficie (m²)", heads: "Persone", addRoom: "Aggiungi una stanza",
      shared: "Parte dell'affitto per gli spazi comuni (%)", sharedHint: "Cucina, soggiorno, bagno: questa parte si divide per persona, il resto in base alla grandezza delle stanze.",
      people: "Persone", person: "Persona {n}", income: "Stipendio al mese", addPerson: "Aggiungi una persona", name: "Nome", roomName: "Nome", result: "Chi paga quanto", each: "{amount} a persona",
      example: { total: "1200", incomes: ["3000", "2000"] },
    },
    how: [
      { title: "Per stanza", text: "La parte degli spazi comuni si divide per il numero di persone in casa. Il resto va alle stanze in base alla superficie: una stanza grande il doppio ne paga il doppio." },
      { title: "Due persone in una stanza", text: "Imposta 2 come numero di persone per quella stanza. La quota della stanza resta una sola, ma per gli spazi comuni contano entrambe." },
      { title: "In base allo stipendio", text: "Lo stipendio di ogni persona si divide per la somma degli stipendi. Chi guadagna il 60% del totale paga il 60% dell'affitto e delle spese." },
    ],
    faq: [
      { q: "È più giusto per stanza o per stipendio?", a: "Tra coinquilini è più facile accordarsi sulla stanza, perché nessuno deve dire quanto guadagna. Le coppie e gli amici stretti con stipendi molto diversi spesso preferiscono lo stipendio. Decidete insieme prima di scegliere le stanze." },
      { q: "Quanta parte dell'affitto sono gli spazi comuni?", a: "Non c'è una regola fissa. La metà è un buon punto di partenza; se il soggiorno è grande e le stanze sono piccole, alzate la percentuale." },
      { q: "Stipendio netto o lordo?", a: "Vanno bene entrambi, purché tutti usino lo stesso. Il netto è più vicino a quello che ognuno può davvero spendere." },
      { q: "Possiamo dividere così anche le bollette?", a: "Sì. Aggiungetele al totale, oppure calcolatele a parte: l'affitto per stanza, e luce, acqua e internet in parti uguali." },
    ],
  },
  fuel: {
    meta: { title: "Calcolo benzina viaggio: quanto paga ognuno? · Orti", description: "Calcola la benzina di un viaggio in auto e dividila tra chi è a bordo, con autostrada e parcheggio. Gratis e senza registrazione." },
    name: "Calcolo benzina viaggio",
    card: "Benzina, autostrada e parcheggio di un viaggio, a persona.",
    title: "Calcolo benzina viaggio e quota a persona",
    lead: "Distanza, consumo e prezzo al litro: guarda quanto costa il viaggio in auto e quanto paga ogni persona.",
    f: {
      units: [{ id: "metric", label: "L/100 km", distance: "Distanza (km)", consumption: "Consumo (L/100 km)", price: "Prezzo al litro", volume: "L", example: ["450", "7", "1,80"] }],
      unitLabel: "Unità", extras: "Autostrada e parcheggio", people: "Persone in auto, compreso chi guida", round: "Andata e ritorno (distanza doppia)", driver: "Paga anche chi guida",
      result: "A persona", used: "Benzina", fuelCost: "Costo della benzina", total: "Totale", text: "Benzina {fuel}, autostrada e parcheggio {extras}, totale {total}. A persona: {each}.",
    },
    how: [
      { title: "La benzina del viaggio", text: "Distanza per consumo, diviso 100: sono i litri che servono per il viaggio." },
      { title: "Benzina più autostrada", text: "I litri si moltiplicano per il prezzo al litro. Poi si aggiungono autostrada e parcheggio." },
      { title: "Diviso tra chi paga", text: "Il totale si divide in parti uguali tra chi è in auto. Se chi guida non paga, si divide solo tra i passeggeri." },
    ],
    faq: [
      { q: "Chi guida paga la benzina?", a: "Lo decide il gruppo. C'è chi lo esclude perché l'auto si consuma e chi divide tra tutti. Parlatene prima del primo pieno." },
      { q: "Dove trovo il consumo della mia auto?", a: "Quasi tutte le auto mostrano la media sul cruscotto. Oppure fai il pieno due volte: dividi i litri del secondo per i chilometri percorsi e moltiplica per 100." },
      { q: "E se qualcuno fa solo l'andata?", a: "Calcolate andata e ritorno separatamente, ognuno con il numero di persone che erano in auto." },
    ],
  },
};
