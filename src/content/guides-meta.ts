import type { GuideLocale } from "@/i18n/translations";

/** Search title and description of the guides hub in each language. */
export const hubMeta: Record<GuideLocale, { title: string; description: string }> = {
  tr: { title: "Ortak harcama rehberi: ev, tatil, arkadaşlar · Orti", description: "Tatilde, evde, arkadaş grubunda ortak harcama: 15 soru ve kısa cevapları." },
  en: { title: "How to split costs with friends and flatmates: guides · Orti", description: "Shared costs on a trip, at home and among friends: 15 questions and their short answers." },
  de: { title: "Kosten teilen mit Freunden und in der WG: Ratgeber · Orti", description: "Gemeinsame Kosten im Urlaub, in der WG und im Freundeskreis: 15 Fragen und ihre kurzen Antworten." },
  es: { title: "Cómo dividir gastos con amigos y en el piso: guías · Orti", description: "Gastos compartidos de viaje, en casa y entre amigos: 15 preguntas y sus respuestas cortas." },
  fr: { title: "Partager les frais entre amis et en coloc : guides · Orti", description: "Dépenses partagées en voyage, en colocation et entre amis : 15 questions et leurs réponses courtes." },
  it: { title: "Come dividere le spese con amici e coinquilini: guide · Orti", description: "Spese condivise in viaggio, in casa e tra amici: 15 domande e le loro risposte brevi." },
  pt: { title: "Como dividir despesas com amigos e em casa: guias · Orti", description: "Despesas compartilhadas na viagem, em casa e entre amigos: 15 perguntas e suas respostas curtas." },
  ru: { title: "Как делить расходы с друзьями и соседями: гайды · Orti", description: "Общие расходы в поездке, дома и в компании друзей: 15 вопросов и короткие ответы на них." },
  ar: { title: "كيف تقسّم المصاريف مع الأصدقاء وشركاء السكن: أدلة · Orti", description: "المصاريف المشتركة في السفر والبيت وبين الأصدقاء: 15 سؤالًا وإجاباتها القصيرة." },
};

/** Everything this file says in one language, for the copy guard. */
export const guidesMetaText = (lang: GuideLocale) => [hubMeta[lang].title, hubMeta[lang].description, ...Object.values(guideMetaTitles[lang])].join(" ");

/**
 * A guide's search title is its question. The questions that run past 60 characters get a shorter
 * one here, by guide id; the page itself keeps the full question.
 */
export const guideMetaTitles: Record<GuideLocale, Record<string, string>> = {
  tr: {
    "arabayla-yolculuk-masraflari": "Arabayla tatilde benzin ve otoyol masrafı nasıl bölünür?",
    "herkes-ayni-seyi-yapmadiysa": "Herkes aynı şeyi yapmadıysa tatil masrafı nasıl bölünür?",
    "yurt-disinda-farkli-para-birimi": "Yurt dışı tatilinde euro ve lira masrafı nasıl hesaplanır?",
    "ev-arkadasi-fatura-duzeni": "Evde elektrik, su ve internet faturası nasıl bölünür?",
    "ortak-market-duzeni": "Ev arkadaşlarıyla ortak market alışverişi nasıl izlenir?",
    "eve-biri-tasininca-ayrilinca": "Ev arkadaşı taşınırken, ayrılırken hesap nasıl kapatılır?",
  },
  en: {
    "ortak-tatil-butcesi": "A shared trip kitty, or record who paid for what?",
    "herkes-ayni-seyi-yapmadiysa": "How do you split trip costs when not everyone joins in?",
    "ev-arkadasi-fatura-duzeni": "How do flatmates split electricity, water and internet?",
    "depozito-ve-ortak-esya": "How do flatmates split the deposit and shared furniture?",
    "borcu-nazikce-istemek": "How do you ask a friend to pay their share of an expense?",
    "restoranda-esit-mi-yedigini-mi": "Split a restaurant bill evenly, or pay for what you ordered?",
    "kucuk-borclar-birikince": "When and how should you settle small debts with friends?",
  },
  de: {
    "ortak-tatil-butcesi": "Urlaubskasse oder aufschreiben, wer was bezahlt hat?",
    "herkes-ayni-seyi-yapmadiysa": "Wie teilt man Urlaubskosten, wenn nicht alle mitmachen?",
    "yurt-disinda-farkli-para-birimi": "Wie teilt man Reisekosten in einer fremden Währung?",
    "odalar-esit-degilse-kira": "Wie teilt man die Miete bei unterschiedlich großen Zimmern?",
    "eve-biri-tasininca-ayrilinca": "WG: Wie rechnet man ab, wenn jemand ein- oder auszieht?",
    "depozito-ve-ortak-esya": "Wie teilt man in der WG Kaution und Anschaffungen auf?",
    "borcu-nazikce-istemek": "Wie bittet man Freunde, ihren Anteil zu zahlen?",
    "restoranda-esit-mi-yedigini-mi": "Restaurantrechnung: gleich teilen oder jeder zahlt seins?",
    "kucuk-borclar-birikince": "Wann und wie begleicht man kleine Schulden unter Freunden?",
  },
  es: {
    "herkes-ayni-seyi-yapmadiysa": "¿Cómo dividir los gastos del viaje si no todos participan?",
    "ev-arkadasi-fatura-duzeni": "¿Cómo dividir las facturas entre compañeros de piso?",
    "ortak-market-duzeni": "¿Cómo organizar la compra compartida en un piso compartido?",
    "odalar-esit-degilse-kira": "¿Cómo dividir el alquiler con habitaciones desiguales?",
    "eve-biri-tasininca-ayrilinca": "¿Cómo hacer cuentas si un compañero de piso entra o se va?",
    "depozito-ve-ortak-esya": "¿Cómo repartir la fianza y las compras del piso?",
    "borcu-nazikce-istemek": "¿Cómo pedirle a un amigo que te pague su parte?",
    "restoranda-esit-mi-yedigini-mi": "¿Dividir la cuenta a partes iguales o cada uno lo suyo?",
    "hep-ayni-kisi-oduyorsa": "¿Qué hacer cuando siempre paga la misma persona?",
  },
  fr: {
    "ortak-tatil-butcesi": "En voyage : cagnotte commune ou noter qui a payé quoi ?",
    "arabayla-yolculuk-masraflari": "Comment partager l'essence et les péages en voiture ?",
    "herkes-ayni-seyi-yapmadiysa": "Comment partager un voyage si tous n'ont pas tout fait ?",
    "yurt-disinda-farkli-para-birimi": "Comment partager des dépenses payées en devise étrangère ?",
    "ev-arkadasi-fatura-duzeni": "Comment partager électricité, eau et internet en coloc ?",
    "odalar-esit-degilse-kira": "Comment répartir le loyer si les chambres sont inégales ?",
    "eve-biri-tasininca-ayrilinca": "Colocation : quels comptes quand quelqu'un arrive ou part ?",
    "depozito-ve-ortak-esya": "Colocation : comment partager la caution et les achats ?",
    "borcu-nazikce-istemek": "Comment demander à un ami de rembourser sa part ?",
    "restoranda-esit-mi-yedigini-mi": "Au restaurant : parts égales ou chacun sa commande ?",
    "hep-ayni-kisi-oduyorsa": "Que faire quand la même personne paie toujours ?",
    "kucuk-borclar-birikince": "Quand et comment régler les petites dettes entre amis ?",
  },
  it: {
    "ortak-tatil-butcesi": "In viaggio: cassa comune o segnare chi ha pagato cosa?",
    "herkes-ayni-seyi-yapmadiysa": "Come dividere le spese del viaggio se non tutti partecipano?",
    "yurt-disinda-farkli-para-birimi": "Come dividere le spese di viaggio pagate in valuta estera?",
    "ev-arkadasi-fatura-duzeni": "Come dividere luce, acqua e internet tra coinquilini?",
    "eve-biri-tasininca-ayrilinca": "Come fare i conti quando un coinquilino arriva o va via?",
    "depozito-ve-ortak-esya": "Come dividere tra coinquilini cauzione e acquisti comuni?",
    "borcu-nazikce-istemek": "Come chiedere a un amico di restituire la sua parte?",
    "restoranda-esit-mi-yedigini-mi": "Al ristorante: conto alla romana o ognuno paga il suo?",
    "hep-ayni-kisi-oduyorsa": "Come pareggiare i conti se paga sempre la stessa persona?",
    "kucuk-borclar-birikince": "Quando e come saldare i piccoli debiti tra amici?",
  },
  pt: {
    "ortak-tatil-butcesi": "Na viagem: caixinha ou anotar quem pagou o quê?",
    "herkes-ayni-seyi-yapmadiysa": "Como dividir a viagem quando nem todos fazem tudo?",
    "yurt-disinda-farkli-para-birimi": "Como dividir gastos de viagem pagos em moeda estrangeira?",
    "ev-arkadasi-fatura-duzeni": "Como dividir luz, água e internet com quem mora junto?",
    "depozito-ve-ortak-esya": "Como dividir a caução e as coisas compradas juntos no apê?",
    "borcu-nazikce-istemek": "Como cobrar um amigo que deve a parte dele numa despesa?",
    "restoranda-esit-mi-yedigini-mi": "Conta do restaurante: dividir por igual ou cada um o seu?",
  },
  ru: {
    "ortak-tatil-butcesi": "Что удобнее в поездке: общая касса или записи расходов?",
    "herkes-ayni-seyi-yapmadiysa": "Как делить расходы в поездке, если участвовали не все?",
    "yurt-disinda-farkli-para-birimi": "Как разделить расходы, если платили в иностранной валюте?",
    "ev-arkadasi-fatura-duzeni": "Как соседям делить счета за свет, воду и интернет?",
    "eve-biri-tasininca-ayrilinca": "Как рассчитаться, когда сосед съезжает или въезжает?",
    "depozito-ve-ortak-esya": "Как соседям разделить залог и вещи, купленные вместе?",
    "restoranda-esit-mi-yedigini-mi": "Счёт в ресторане: поровну или каждый платит за своё?",
    "hep-ayni-kisi-oduyorsa": "Что делать, если всё время платит один и тот же человек?",
  },
  ar: {
    "depozito-ve-ortak-esya": "كيف يقسم شركاء السكن التأمين والأغراض المشتركة؟",
  },
};
