import type { SituationCopy } from "@/content/situations";
import type { Situation } from "@/content/guide-slugs";

const t = {
  addAlt: "Aggiunta di una spesa su Orti (in inglese): importo, categoria e divisione",
  splitAlt: "Schermata di divisione di Orti (in inglese): Uguale, Importo e Percentuale, chi partecipa e la quota di ciascuno",
  payAlt: "Registrazione di un pagamento su Orti (in inglese): chi, a chi, quanto",
  payStep: "Paga con un bonifico o in contanti. Poi lo registri su Orti e il debito sparisce.",
  scanText: "Scrivi l'importo o scansiona lo scontrino: importo, categoria e data si compilano da soli.",
  noApp: "Nessun problema, aggiungi quella persona al gruppo con il suo nome. Potrà unirsi più avanti con un link, un codice QR o un codice a 6 cifre e prendere il suo nome.",
  offline: "Nessun problema. Orti funziona anche offline e continui ad aggiungere spese.",
  noMoney: "No. Orti non sposta denaro. Paghi tu, con un bonifico o in contanti, e poi lo registri nell'app.",
};
const noMoneyQ = "È Orti a inviare i soldi?";

export const situationsIt: Record<Situation, SituationCopy> = {
  tatil: {
    title: "Il viaggio finisce. E i conti pure.",
    lead: "Dividere le spese di viaggio senza fogli di calcolo: chi paga l'hotel, la benzina o la cena aggiunge la spesa, e Orti la divide. Al rientro è già chiaro chi paga chi, e quanto.",
    stepsTitle: "Dividere le spese di viaggio in quattro passi",
    steps: [
      { image: "06-invite-preview", alt: "Schermata di invito di Orti (in inglese): unirsi al gruppo «Lisbon Trip» scegliendo uno dei nomi", title: "Crea il gruppo, scrivi i nomi", text: "I tuoi amici non devono scaricare l'app. Possono unirsi più avanti con un link, un codice QR o un codice a 6 cifre e prendere il loro nome." },
      { image: "04-add-expense", alt: t.addAlt, title: "Chi paga aggiunge la spesa", text: t.scanText },
      { image: "03-group-detail", alt: "Schermata del gruppo su Orti (in inglese): Ali ti deve 160 $", title: "Chi deve a chi, sempre in vista", text: "I conti si aggiornano a ogni spesa. Neanche a metà viaggio c'è da indovinare." },
      { image: "03b-group-settled", alt: "Schermata del gruppo su Orti (in inglese): tutto saldato", title: "Al rientro, saldate con pochi pagamenti", text: "Orti scioglie il nodo. Pagate con un bonifico o in contanti, registratelo e i conti sono chiusi." },
    ],
    factsTitle: "Quello che capita in viaggio",
    facts: [
      { title: "Se siete all'estero", text: "Inserisci ogni spesa nella valuta in cui hai pagato. Orti ha più di 30 valute." },
      { title: "Se non c'è campo", text: "In montagna, in barca, in aereo: puoi aggiungere spese senza internet." },
      { title: "Se fate una cassa comune", text: "Ognuno mette una somma all'inizio e le piccole spese escono da lì. Su Orti c'è la cassa comune del gruppo." },
      { title: "Se non tutti fanno tutto", text: "La gita in barca l'avete fatta solo in due? Dividete quella spesa tra chi c'era: in parti uguali, per importo o in percentuale." },
    ],
    readTitle: "Da leggere prima di partire",
    readText: "Cinque guide brevi: una lista di cose da preparare, tabelle per decidere ed esempi con numeri veri.",
    faqTitle: "Domande sui viaggi",
    faq: [
      { q: "E se all'estero spendiamo in un'altra valuta?", a: "Inserisci ogni spesa nella valuta in cui hai pagato. Orti ha più di 30 valute." },
      { q: "E se non c'è campo?", a: t.offline },
      { q: "E se qualcuno non scarica l'app?", a: t.noApp },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  ev: {
    title: "Arriva fine mese e nessuno rincorre nessuno.",
    lead: "Dividere le spese tra coinquilini: affitto, bollette, internet, spesa. Chi paga aggiunge la spesa, Orti divide, e a fine mese è già chiaro chi paga chi, e quanto.",
    stepsTitle: "Le spese di casa in quattro passi",
    steps: [
      { image: "02-groups", alt: "Schermata dei gruppi su Orti (in inglese): Lisbon Trip, Flatmates e Friday Dinner", title: "Crea un gruppo per la casa", text: "Aggiungi i coinquilini per nome. Chi vuole può unirsi più avanti con un link, un codice QR o un codice a 6 cifre." },
      { image: "04-add-expense", alt: t.addAlt, title: "Chi paga la bolletta la aggiunge", text: t.scanText },
      { image: "04b-split", alt: t.splitAlt, title: "Correggi quando le quote non sono uguali", text: "Se le stanze sono diverse o qualcuno è stato via quel mese, dividete per importo o in percentuale." },
      { image: "07-record-payment", alt: t.payAlt, title: "Paga a fine mese e registralo", text: t.payStep },
    ],
    factsTitle: "Quello che capita in casa",
    facts: [
      { title: "Se le stanze non sono uguali", text: "Dividete l'affitto per importo o in percentuale, così ognuno conosce la sua quota dall'inizio." },
      { title: "Se lo scontrino è lungo", text: "Scansionalo: importo, categoria e data si compilano da soli." },
      { title: "Se arriva qualcuno di nuovo", text: "Aggiungi la persona per nome. Non serve aspettare che abbia l'app: potrà unirsi più avanti e prendere il suo nome." },
      { title: "Se la casa non è il tuo unico gruppo", text: "Casa, viaggi, amici: i primi 3 gruppi che crei sono gratis." },
    ],
    readTitle: "Leggetele insieme in casa",
    readText: "Cinque guide brevi: bollette, spesa, affitto, traslochi e cauzione.",
    faqTitle: "Domande tra coinquilini",
    faq: [
      { q: "E se il mio coinquilino non scarica l'app?", a: t.noApp },
      { q: "Dobbiamo dividere l'affitto in parti uguali?", a: "No. Puoi dividere qualsiasi spesa in parti uguali, per importo o in percentuale." },
      { q: "Quante spese e quante persone posso aggiungere?", a: "Quante ne vuoi. Nella parte gratuita spese e persone sono illimitate." },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
  arkadas: {
    title: "Arriva il conto. Il buonumore resta.",
    lead: "Dividere il conto tra amici: la cena del venerdì, il regalo di gruppo, i caffè. Chi paga lo aggiunge, Orti divide, e i piccoli debiti non si accumulano.",
    stepsTitle: "Dividere il conto in quattro passi",
    steps: [
      { image: "11-receipt-scan", alt: "Aggiunta di una spesa su Orti (in inglese): categoria Spesa, in parti uguali tra quattro persone", title: "Scansiona lo scontrino quando arriva il conto", text: "Importo, categoria e data si compilano da soli. Oppure scrivili tu, se preferisci." },
      { image: "04b-split", alt: t.splitAlt, title: "Alla romana o ognuno il suo?", text: "Uguale, Importo o Percentuale: scegliete quello che va bene per il tavolo." },
      { image: "14-friend-detail", alt: "Schermata di un amico su Orti (in inglese): tre gruppi in comune con Ali, che ti deve 190,65 $", title: "Vedi a che punto sei con ogni amico", text: "Il tuo saldo con una persona, sommando i gruppi in comune, in una sola schermata." },
      { image: "07-record-payment", alt: t.payAlt, title: "Registralo quando è pagato", text: t.payStep },
    ],
    factsTitle: "Quello che capita tra amici",
    facts: [
      { title: "Se non avete mangiato tutti le stesse cose", text: "Dividete il conto per importo, così il piatto caro lo paga chi l'ha ordinato." },
      { title: "Se paga sempre la stessa persona", text: "Aggiungete ogni pagamento e lasciate che siano i numeri a dire chi ha anticipato di più." },
      { title: "Se chiedere ti imbarazza", text: "Ci sono promemoria già pronti in sei toni, dal gentile al formale. Puoi modificarli prima di inviarli." },
      { title: "Se i debiti sono un groviglio", text: "Orti riduce i debiti del gruppo al minor numero di pagamenti e ti dice chi manda cosa a chi." },
    ],
    readTitle: "Da leggere prima di sedersi a tavola",
    readText: "Cinque guide brevi: messaggi pronti da inviare, tabelle per decidere ed esempi con numeri veri.",
    faqTitle: "Domande tra amici",
    faq: [
      { q: "E se un amico non scarica l'app?", a: t.noApp },
      { q: "Dobbiamo dividere il conto in parti uguali?", a: "No. Puoi dividere qualsiasi spesa in parti uguali, per importo o in percentuale." },
      { q: "E se non c'è campo?", a: t.offline },
      { q: noMoneyQ, a: t.noMoney },
    ],
  },
};
