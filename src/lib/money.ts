import type { Locale } from "@/i18n/translations";

/** Demo amounts: "2.180 ₺" / "2.180,50 ₺" in Turkish, "$218" / "$218.50" in English. */
export function formatMoney(cents: number, locale: Locale): string {
  const hasCents = cents % 100 !== 0;
  const n = new Intl.NumberFormat(locale === "en" ? "en-US" : "tr-TR", {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(cents / 100);
  return locale === "en" ? `$${n}` : `${n} ₺`;
}

/** The amount as typed in the input, without the currency sign. */
export function formatAmountInput(cents: number, locale: Locale): string {
  return formatMoney(cents, locale).replace(/[$₺]/g, "").trim();
}
