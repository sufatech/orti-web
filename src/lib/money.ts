import type { GuideLocale } from "@/i18n/translations";

/** How each language writes a number, and the demo currency: the one its guides use. */
const FORMATS: Record<GuideLocale, { numbers: string; before?: string; after?: string }> = {
  tr: { numbers: "tr-TR", after: " ₺" },
  en: { numbers: "en-US", before: "$" },
  de: { numbers: "de-DE", after: " €" },
  es: { numbers: "es-ES", after: " €" },
  fr: { numbers: "fr-FR", after: " €" },
  it: { numbers: "it-IT", after: " €" },
  pt: { numbers: "pt-BR", before: "R$ " },
  ru: { numbers: "ru-RU", after: " ₽" },
  // Without the isolates (U+2066, U+2069) "$218" after an Arabic word shows as "218$"
  ar: { numbers: "ar-u-nu-latn", before: "\u2066$", after: "\u2069" },
};

/** The same isolates around the amounts written by hand in Arabic copy. */
export const isolateAmounts = <T>(copy: T): T => JSON.parse(JSON.stringify(copy).replace(/\$\d[\d.,]*(?<=\d)/g, "\u2066$&\u2069"));

/** Russian groups digits from five on: 4360, but 12 800. */
export const numberFormat = (locale: GuideLocale, options?: Intl.NumberFormatOptions) => new Intl.NumberFormat(FORMATS[locale].numbers, { ...(locale === "ru" && { useGrouping: "min2" }), ...options });

/** The decimal mark of a language: "," or ".". */
export const decimalMark = (locale: GuideLocale) => numberFormat(locale).formatToParts(1.5).find((p) => p.type === "decimal")!.value;

/** Demo amounts: "2.180 ₺" / "2.180,50 ₺" in Turkish, "$218" / "$218.50" in English. */
export function formatMoney(cents: number, locale: GuideLocale): string {
  const { before = "", after = "" } = FORMATS[locale];
  const hasCents = cents % 100 !== 0;
  const n = numberFormat(locale, { minimumFractionDigits: hasCents ? 2 : 0, maximumFractionDigits: 2 }).format(cents / 100);
  return `${before}${n}${after}`;
}

/** The amount as typed in the input, without the currency sign. */
export function formatAmountInput(cents: number, locale: GuideLocale): string {
  return formatMoney(cents, locale).replace(/R?[$₺€₽]/g, "").trim();
}
