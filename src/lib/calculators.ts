import type { GuideLocale } from "@/i18n/translations";
import { decimalMark, numberFormat } from "@/lib/money";
import { fewestPayments, type Debt } from "@/lib/tangle";

/** The sums behind the calculator pages (components/tools). Amounts are in cents unless a name says otherwise. */

/**
 * A number as people type it. The language's own decimal mark always counts as one; the other mark is a
 * thousands separator only in front of three digits, so "6.5" is six and a half in German too.
 * Arabic digits are read as well. Anything else is 0.
 */
export function parseNumber(text: string, locale: GuideLocale): number {
  const mark = decimalMark(locale);
  let t = text
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/٫/g, ".")
    .replace(/[\s٬'’]/g, "");
  const last = Math.max(t.lastIndexOf("."), t.lastIndexOf(","));
  if (last >= 0) {
    const sign = t[last];
    const both = t.includes(".") && t.includes(",");
    const repeated = t.indexOf(sign) !== last;
    const decimal = !repeated && (both || sign === mark || t.length - last - 1 !== 3);
    t = decimal ? `${t.slice(0, last).replace(/[.,]/g, "")}.${t.slice(last + 1)}` : t.replace(/[.,]/g, "");
  }
  return /^\d*\.?\d*$/.test(t) ? Number(t) || 0 : 0;
}

export const parseCents = (text: string, locale: GuideLocale) => Math.round(parseNumber(text, locale) * 100);

/** An amount without a currency: the visitor's own currency is the one that counts. */
export function plainAmount(cents: number, locale: GuideLocale): string {
  const digits = cents % 100 === 0 ? 0 : 2;
  return numberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(cents / 100);
}

/** Splits `total` by weight into whole cents that add up exactly; the odd cents go to the largest remainders. */
export function divide(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (sum <= 0) return weights.map(() => 0);
  const exact = weights.map((w) => (total * w) / sum);
  const out = exact.map(Math.floor);
  const order = exact.map((x, i) => i).sort((a, b) => exact[b] - out[b] - (exact[a] - out[a]) || a - b);
  const odd = total - out.reduce((a, b) => a + b, 0);
  for (let i = 0; i < odd; i++) out[order[i]] += 1;
  return out;
}

export type GroupExpense = {
  amount: number;
  /** Index of who paid. */
  payer: number;
  /** For each person, whether they share this expense. */
  shares: boolean[];
};

export type GroupResult = { total: number; paid: number[]; share: number[]; payments: Debt[] };

/** Who paid what, what each person's share comes to, and the payments that even it out. */
export function settleGroup(expenses: GroupExpense[], people: number): GroupResult {
  const paid = Array.from({ length: people }, () => 0);
  const share = [...paid];
  for (const e of expenses) {
    paid[e.payer] += e.amount;
    divide(e.amount, e.shares.map(Number)).forEach((cents, i) => (share[i] += cents));
  }
  return { total: paid.reduce((a, b) => a + b, 0), paid, share, payments: fewestPayments(paid.map((p, i) => p - share[i])) };
}

export type Room = { size: number; people: number };

/** Rent by room: `shared` percent of it is split by head, the rest by room size (as in the guide on unequal rooms). */
export function rentByRoom(total: number, rooms: Room[], shared: number): number[] {
  const heads = rooms.reduce((n, r) => n + r.people, 0);
  const area = rooms.reduce((n, r) => n + r.size, 0);
  if (!heads || !area) return rooms.map(() => 0);
  const s = Math.min(100, shared) / 100;
  return divide(total, rooms.map((r) => (s * r.people) / heads + ((1 - s) * r.size) / area));
}

/** Distance and consumption units: L/100 km, km/L, US miles per gallon (price per gallon), UK miles per gallon (price per litre). */
export type FuelUnit = "metric" | "kml" | "us" | "uk";
const LITRES_PER_UK_GALLON = 4.54609;

/** Fuel used, in the unit it is sold in. */
export function fuelUsed(unit: FuelUnit, distance: number, consumption: number): number {
  if (!consumption) return 0;
  if (unit === "metric") return (distance * consumption) / 100;
  return (distance / consumption) * (unit === "uk" ? LITRES_PER_UK_GALLON : 1);
}
