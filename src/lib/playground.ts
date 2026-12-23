import type { GuideLocale } from "@/i18n/translations";
import { decimalMark, formatMoney } from "@/lib/money";
import { splitWords } from "@/lib/split-words";

/** The home page playground: one expense, four people, split like the app's split screen. */

/** 0 equal, 1 typed amounts, 2 typed percentages. */
export type SplitMode = 0 | 1 | 2;

export type SplitState = {
  /** Total in cents. */
  amount: number;
  /** Index of who paid. */
  payer: number;
  mode: SplitMode;
  /** Equal mode: who shares the expense. */
  included: boolean[];
  /** Amount / percent mode: what is typed in each field. */
  typed: string[];
};

export type SplitResult = {
  /** Each person's slice in hundredths of the mode's unit (cents, or percent x 100). */
  values: number[];
  /** What the slices must add up to, in the same unit. */
  target: number;
  /** target - sum(values): above zero is "left", below zero is "over". */
  left: number;
  done: boolean;
  /** Each person's share in cents; always adds up to the amount once done. */
  shares: number[];
};

export const splitPeople = (locale: GuideLocale) => splitWords[locale].people;

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** "1.250,5" (tr) or "1,250.5" (en) in hundredths; anything else counts as 0. */
export function parseTyped(text: string, locale: GuideLocale): number {
  const mark = decimalMark(locale);
  const normal = text.replace(/\s/g, "").replaceAll(mark === "," ? "." : ",", "").replace(mark, ".");
  return Math.max(0, Math.round((Number(normal) || 0) * 100));
}

/** Hundredths as typed text: "545", "33,34" (tr) / "54.50" (en). */
export function plain(hundredths: number, locale: GuideLocale): string {
  const text = hundredths % 100 === 0 ? String(hundredths / 100) : (hundredths / 100).toFixed(2);
  return text.replace(".", decimalMark(locale));
}

/** Money with a no-break space, so a sentence never wraps inside an amount. */
export const money = (cents: number, locale: GuideLocale) => formatMoney(cents, locale).replaceAll(" ", "\u00a0");

const SPACED_PERCENT: GuideLocale[] = ["de", "es", "fr", "ru"];

/** "%12,5" in Turkish, "12.5%" in English, "12,5 %" in German. */
export function percent(hundredths: number, locale: GuideLocale): string {
  const n = String(hundredths / 100).replace(".", decimalMark(locale));
  if (locale === "tr") return `%${n}`;
  if (locale === "ar") return `\u2066${n}%\u2069`; // see lib/money
  return SPACED_PERCENT.includes(locale) ? `${n}\u00a0%` : `${n}%`;
}

/** Splits `total` evenly over the people who are in; the odd hundredths go one each to the first people. */
function even(total: number, included: boolean[]): number[] {
  const order = included.map((on, i) => (on ? i : -1)).filter((i) => i >= 0);
  const base = Math.floor(total / order.length);
  let extra = total - base * order.length;
  const out = included.map(() => 0);
  for (const i of order) out[i] = base + (extra-- > 0 ? 1 : 0);
  return out;
}

/** Amount / percent fields start from an even split that adds up exactly. */
export function prefill(state: Pick<SplitState, "amount" | "mode" | "included">, locale: GuideLocale): string[] {
  const parts = even(state.mode === 1 ? state.amount : 10000, state.included);
  return state.included.map((on, i) => (on ? plain(parts[i], locale) : ""));
}

export function computeSplit(state: SplitState, locale: GuideLocale): SplitResult {
  const { amount, mode } = state;
  if (mode === 0) {
    const shares = even(amount, state.included);
    if (state.included[state.payer]) {
      // The odd cents stay with the payer, so everybody else owes the same amount.
      const base = Math.floor(amount / state.included.filter(Boolean).length);
      state.included.forEach((on, i) => (shares[i] = on ? base : 0));
      shares[state.payer] += amount - sum(shares);
    }
    return { values: shares, target: amount, left: 0, done: true, shares };
  }
  const values = state.typed.map((t) => parseTyped(t, locale));
  const target = mode === 2 ? 10000 : amount;
  const left = target - sum(values);
  const done = left === 0;
  const shares = mode === 2 ? values.map((v) => Math.round((amount * v) / 10000)) : [...values];
  if (mode === 2 && done) shares[values.findIndex(Boolean)] += amount - sum(shares); // rounding cent
  return { values, target, left, done, shares };
}

/** The ring: one arc per person, in user units of a circle with radius 80. Unallocated space stays empty. */
export function donutArcs(r: SplitResult): { length: number; offset: number; on: boolean }[] {
  const C = 2 * Math.PI * 80;
  const whole = Math.max(r.target, r.target - r.left);
  const gap = r.done && r.values.filter(Boolean).length === 1 ? 0 : 20;
  let start = gap / 2;
  return r.values.map((v) => {
    const span = (C * v) / whole;
    const arc = { length: Math.max(0, span - gap), offset: -start, on: v > 0 };
    start += span;
    return arc;
  });
}

/** The one sentence Orti would say for these shares. */
export function splitSentence(shares: number[], payerIndex: number, locale: GuideLocale): string {
  const words = splitWords[locale];
  const payer = words.people[payerIndex];
  const owing = words.people.map((p, i) => ({ ...p, you: i === 0, amount: money(shares[i], locale), share: shares[i] })).filter((p, i) => p.share > 0 && i !== payerIndex);
  if (!owing.length) return words.nobody;
  return owing.every((d) => d.share === owing[0].share) ? words.same(owing, payer, payerIndex === 0) : words.mixed(owing, payer);
}

/** What is still missing (or too much) while the typed slices do not add up, in the mode's unit. */
export function leftText(r: SplitResult, mode: SplitMode, locale: GuideLocale): string {
  const n = Math.abs(r.left);
  return mode === 2 ? percent(n, locale) : money(n, locale);
}

export function pendingSentence(r: SplitResult, mode: SplitMode, locale: GuideLocale): string {
  return splitWords[locale].pending(leftText(r, mode, locale), r.left > 0);
}
