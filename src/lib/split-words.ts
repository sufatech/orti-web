import type { GuideLocale } from "@/i18n/translations";

/** What Orti says about a split, in each language of the site. Amounts arrive formatted. */

export type Person = {
  name: string;
  /** "to you", "Ali'ye": the person as the one who receives. */
  to: string;
  /** "Your", "Ali'nin": whose field it is. */
  of: string;
  /** The person as the one the money comes from, where the language needs it. */
  from: string;
};

export type Debtor = Person & { you: boolean; amount: string };

export type SplitWords = {
  people: Person[];
  /** Nobody owes anything. */
  nobody: string;
  /** One person pays, or everyone pays the same amount. */
  same: (debtors: Debtor[], payer: Person, payerIsYou: boolean) => string;
  /** The amounts differ. */
  mixed: (debtors: Debtor[], payer: Person) => string;
  /** The typed shares do not add up yet: `n` is missing, or too much. */
  pending: (n: string, missing: boolean) => string;
  /** One debt as a short label: "Ali to you". */
  debt: (from: Person, to: Person) => string;
};

export const join = (parts: string[], and: string) => (parts.length > 1 ? `${parts.slice(0, -1).join(", ")} ${and} ${parts.at(-1)}` : parts[0]);
const names = (debtors: Debtor[], and: string) => join(debtors.map((d) => d.name), and);
const upper = (s: string) => s[0].toUpperCase() + s.slice(1);

export const splitWords: Record<GuideLocale, SplitWords> = {
  tr: {
    people: [
      { name: "Sen", to: "sana", of: "Senin", from: "senden" },
      { name: "Ali", to: "Ali'ye", of: "Ali'nin", from: "Ali'den" },
      { name: "Leyla", to: "Leyla'ya", of: "Leyla'nın", from: "Leyla'dan" },
      { name: "Sara", to: "Sara'ya", of: "Sara'nın", from: "Sara'dan" },
    ],
    nobody: "Bu harcama tek kişinin. Kimse kimseye borçlu değil.",
    same: (d, payer) => `${names(d, "ve")} ${payer.to} ${d.length > 1 ? "kişi başı " : ""}${d[0].amount} ${trVerb(d)}.`,
    mixed: (d, payer) => `${upper(payer.to)} ${join(d.map((x) => `${x.you ? "sen" : x.name} ${x.amount}`), "ve")} ${trVerb(d)}.`,
    pending: (n, missing) => `Henüz tamam değil: ${n} ${missing ? "kaldı" : "fazla"}.`,
    debt: (from, to) => `${from.name}, ${to.to}`,
  },
  en: {
    people: [
      { name: "You", to: "you", of: "Your", from: "you" },
      { name: "Ali", to: "Ali", of: "Ali's", from: "Ali" },
      { name: "Leyla", to: "Leyla", of: "Leyla's", from: "Leyla" },
      { name: "Sara", to: "Sara", of: "Sara's", from: "Sara" },
    ],
    nobody: "This one is on a single person. Nobody owes anybody.",
    same: (d, payer) => `${names(d, "and")} will ${d.length > 1 ? "each " : ""}pay ${payer.to} ${d[0].amount}.`,
    mixed: (d, payer) => `${join(d.map((x, i) => (i ? `${x.name} ${x.amount}` : `${x.name} will pay ${x.amount}`)), "and")} to ${payer.to}.`,
    pending: (n, missing) => `Not there yet: ${n} ${missing ? "left" : "over"}.`,
    debt: (from, to) => `${from.name} to ${to.to}`,
  },
  de: {
    people: [
      { name: "Du", to: "dir", of: "Dein Feld:", from: "dir" },
      { name: "Ali", to: "Ali", of: "Ali:", from: "Ali" },
      { name: "Leyla", to: "Leyla", of: "Leyla:", from: "Leyla" },
      { name: "Sara", to: "Sara", of: "Sara:", from: "Sara" },
    ],
    nobody: "Diese Ausgabe betrifft nur eine Person. Niemand schuldet jemandem etwas.",
    same: (d, payer) => `${names(d, "und")} ${d.length === 1 ? (d[0].you ? "zahlst" : "zahlt") : d[0].you ? "zahlt" : "zahlen"} ${payer.to} ${d.length > 1 ? "je " : ""}${d[0].amount}.`,
    mixed: (d, payer) => `An ${payer.name === "Du" ? "dich" : payer.name}: ${join(d.map((x) => `${x.amount} von ${x.from}`), "und")}.`,
    pending: (n, missing) => `Noch nicht fertig: ${n} ${missing ? "offen" : "zu viel"}.`,
    debt: (from, to) => `${from.name} an ${to.name === "Du" ? "dich" : to.name}`,
  },
  es: {
    people: [
      { name: "Tú", to: "ti", of: "Tu parte:", from: "ti" },
      { name: "Ali", to: "Ali", of: "Ali:", from: "Ali" },
      { name: "Leyla", to: "Leyla", of: "Leyla:", from: "Leyla" },
      { name: "Sara", to: "Sara", of: "Sara:", from: "Sara" },
    ],
    nobody: "Este gasto es de una sola persona. Nadie debe nada a nadie.",
    same: (d, payer, payerIsYou) => {
      const verb = d.length === 1 ? (d[0].you ? "pagas" : "paga") : d[0].you ? "pagáis" : "pagan";
      return `${names(d, "y")} ${payerIsYou ? "te" : "le"} ${verb} ${d[0].amount}${d.length > 1 ? " por persona" : ""}${payerIsYou ? "" : ` a ${payer.to}`}.`;
    },
    mixed: (d, payer) => `Para ${payer.to}: ${join(d.map((x) => `${x.amount} de ${x.from}`), "y")}.`,
    pending: (n, missing) => `Aún no cuadra: ${missing ? "faltan" : "sobran"} ${n}.`,
    debt: (from, to) => `${from.name} a ${to.to}`,
  },
  fr: {
    people: [
      { name: "Toi", to: "toi", of: "Ta part :", from: "de ta part" },
      { name: "Ali", to: "Ali", of: "Ali :", from: "d'Ali" },
      { name: "Leyla", to: "Leyla", of: "Leyla :", from: "de Leyla" },
      { name: "Sara", to: "Sara", of: "Sara :", from: "de Sara" },
    ],
    nobody: "Cette dépense ne concerne qu'une personne. Personne ne doit rien à personne.",
    same: (d, payer, payerIsYou) => {
      const each = d.length > 1 ? " par personne" : "";
      if (payerIsYou) return `${names(d, "et")} te ${d.length > 1 ? "paient" : "paie"} ${d[0].amount}${each}.`;
      const who = !d[0].you ? names(d, "et") : d.length > 1 ? `${names(d, "et")}, vous` : "Tu";
      const verb = d.length === 1 ? (d[0].you ? "paies" : "paie") : d[0].you ? "payez" : "paient";
      return `${who} ${verb} ${d[0].amount}${each} à ${payer.to}.`;
    },
    mixed: (d, payer) => `Pour ${payer.to} : ${join(d.map((x) => `${x.amount} ${x.from}`), "et")}.`,
    pending: (n, missing) => `Le compte n'y est pas : ${n} ${missing ? "à répartir" : "en trop"}.`,
    debt: (from, to) => `${from.name} à ${to.to}`,
  },
  it: {
    people: [
      { name: "Tu", to: "te", of: "La tua quota:", from: "te" },
      { name: "Ali", to: "Ali", of: "Ali:", from: "Ali" },
      { name: "Leyla", to: "Leyla", of: "Leyla:", from: "Leyla" },
      { name: "Sara", to: "Sara", of: "Sara:", from: "Sara" },
    ],
    nobody: "Questa spesa è di una sola persona. Nessuno deve niente a nessuno.",
    same: (d, payer, payerIsYou) => {
      const verb = d.length === 1 ? (d[0].you ? "paghi" : "paga") : d[0].you ? "pagate" : "pagano";
      return `${names(d, "e")} ${payerIsYou ? "ti " : ""}${verb} ${d[0].amount}${d.length > 1 ? " a testa" : ""}${payerIsYou ? "" : ` ${itTo(payer)}`}.`;
    },
    mixed: (d, payer) => `Per ${payer.to}: ${join(d.map((x) => `${x.amount} da ${x.from}`), "e")}.`,
    pending: (n, missing) => `I conti non tornano ancora: ${missing ? `mancano ${n}` : `ci sono ${n} in più`}.`,
    debt: (from, to) => `${from.name} ${itTo(to)}`,
  },
  pt: {
    people: [
      { name: "Você", to: "você", of: "Sua parte:", from: "de você" },
      { name: "Ali", to: "Ali", of: "Ali:", from: "do Ali" },
      { name: "Leyla", to: "Leyla", of: "Leyla:", from: "da Leyla" },
      { name: "Sara", to: "Sara", of: "Sara:", from: "da Sara" },
    ],
    nobody: "Esta despesa é de uma pessoa só. Ninguém deve nada a ninguém.",
    same: (d, payer, payerIsYou) => `${names(d, "e")} ${payerIsYou ? "te " : ""}${d.length > 1 ? "pagam" : "paga"} ${d[0].amount}${d.length > 1 ? " cada" : ""}${payerIsYou ? "" : ` para ${payer.to}`}.`,
    mixed: (d, payer) => `Para ${payer.to}: ${join(d.map((x) => `${x.amount} ${x.from}`), "e")}.`,
    pending: (n, missing) => `Ainda não fechou: ${missing ? "faltam" : "sobram"} ${n}.`,
    debt: (from, to) => `${from.name} para ${to.to}`,
  },
  ru: {
    people: [
      { name: "Вы", to: "вам", of: "Ваша доля:", from: "вас" },
      { name: "Али", to: "Али", of: "Али:", from: "Али" },
      { name: "Лейла", to: "Лейле", of: "Лейла:", from: "Лейлы" },
      { name: "Сара", to: "Саре", of: "Сара:", from: "Сары" },
    ],
    nobody: "Это расход одного человека. Никто никому ничего не должен.",
    same: (d, payer) => `${names(d, "и")} ${d[0].you ? "платите" : d.length > 1 ? "платят" : "платит"} ${payer.to} ${d.length > 1 ? "по " : ""}${d[0].amount}.`,
    mixed: (d, payer) => `${upper(payer.to)}: ${join(d.map((x) => `${x.amount} от ${x.from}`), "и")}.`,
    pending: (n, missing) => `Пока не сходится: ${missing ? "осталось" : "перебор"} ${n}.`,
    debt: (from, to) => `${from.name} → ${to.name === "Вы" ? "вам" : to.to}`,
  },
  ar: {
    people: [
      { name: "أنت", to: "لك", of: "حصتك:", from: "منك" },
      { name: "علي", to: "لعلي", of: "علي:", from: "من علي" },
      { name: "ليلى", to: "لليلى", of: "ليلى:", from: "من ليلى" },
      { name: "سارة", to: "لسارة", of: "سارة:", from: "من سارة" },
    ],
    nobody: "هذا المصروف يخص شخصًا واحدًا. لا أحد مدين لأحد.",
    same: (d, payer) => (d.length > 1 ? `${payer.to} ${d[0].amount} من كل شخص: ${d.map((x) => x.name).join(" و")}.` : `${payer.to} ${d[0].amount} ${d[0].from}.`),
    mixed: (d, payer) => `${payer.to}: ${d.map((x) => `${x.amount} ${x.from}`).join("، ")}.`,
    pending: (n, missing) => `لم يكتمل الحساب بعد: ${missing ? "المتبقي" : "الزائد"} ${n}.`,
    debt: (from, to) => `${to.to} ${from.from}`,
  },
};

function trVerb(d: Debtor[]) {
  if (!d[0].you) return "ödeyecek";
  return d.length > 1 ? "ödeyeceksiniz" : "ödeyeceksin";
}

function itTo(p: Person) {
  return p.to === "Ali" ? "ad Ali" : `a ${p.to}`;
}
