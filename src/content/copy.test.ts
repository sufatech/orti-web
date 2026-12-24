import { describe, expect, it } from "vitest";
import { chrome } from "@/content/chrome";
import { pageMeta } from "@/content/page-meta";
import { guidesUi } from "@/content/guides-ui";
import { homeCopy } from "@/content/home";
import { contactCopy, deleteCopy, legalCopy } from "@/content/pages-copy";
import { situationCopy } from "@/content/situations";
import { toolCopy } from "@/content/tools";
import { guideLocales } from "@/content/guide-slugs";
import { guidesMetaText } from "@/content/guides-meta";
import { localLanguages, type GuideLocale } from "@/i18n/translations";
import { guideText } from "@/lib/guide-parser";
import { allGuides } from "@/lib/guides";

/**
 * Things the app does not have, and words the site does not use; marketing copy and guides must stay clear of them.
 * The legal texts (MDX) are exempt: they are written by their own rules.
 */
const banned = /hedef|\bgoals?\b|cüzdan|wallet|misafir|guest|magic link|passwordless|şifresiz|—|içki|alkol/i;

/**
 * The same list for each language of the guides: goals, wallet, guest, passwordless sign-in, alcohol.
 * Whole words only ("calcolo" is not "alcol", «гостиная» is not «гость»). Russian typography uses the em dash, so it is allowed there.
 */
const word = (list: string) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${list})(?![\\p{L}\\p{N}])`, "iu");
const bannedIn: Record<Exclude<GuideLocale, "tr" | "en">, RegExp[]> = {
  de: [/—/, word("sparziele?|wallet|geldbörse|gastmitglied(er)?|gastzugang|magic link|passwortlos\\p{L}*|alkohol\\p{L}*")],
  es: [/—/, word("metas? de ahorro|wallet|monedero|invitados?|magic link|sin contraseña|alcohol\\p{L}*")],
  fr: [/—/, word("objectifs? d'épargne|wallet|portefeuille|invités?|magic link|sans mot de passe|alcool\\p{L}*")],
  it: [/—/, word("obiettiv[oi] di risparmio|wallet|portafoglio|ospit[ei]|magic link|senza password|alcol|alcolic\\p{L}*")],
  pt: [/—/, word("metas? de economia|wallet|carteira|convidad[oa]s?|magic link|sem senha|álcool|alcoólic\\p{L}*")],
  ru: [word("цел[ьи] накоплений|wallet|кошел[её]к\\p{L}*|гост[ьяюеи]|гост(ей|ям|ями|ях|ем)|magic link|без пароля|алкогол\\p{L}*")],
  ar: [/—/, word("wallet|محفظة|المحفظة|ضيف|الضيف|ضيوف|الضيوف|magic link|بدون كلمة مرور|كحول|الكحول")],
};
/** A subscription price: the plan's name with an amount beside it. */
const price = /\b(Pro|Premium|Plus)\b[^.\n]{0,40}\d|\d[^.\n]{0,12}\b(Pro|Premium)\b/;

const metaIn = Object.fromEntries(guideLocales.map((l) => [l, Object.values(pageMeta).map((m) => m[l])])) as Record<GuideLocale, unknown>;
/** Every text that exists in every language. */
const siteCopy: Record<GuideLocale, unknown>[] = [chrome, homeCopy, situationCopy, guidesUi, contactCopy, deleteCopy, metaIn];

siteCopy.push(toolCopy);
describe("site copy", () => {
  it("promises nothing the app lacks", () => {
    for (const locale of ["tr", "en"] as const) {
      for (const copy of siteCopy) expect(JSON.stringify(copy[locale])).not.toMatch(banned);
      expect(JSON.stringify(legalCopy[locale])).not.toMatch(banned);
    }
    for (const locale of localLanguages) {
      for (const copy of siteCopy) for (const rule of bannedIn[locale]) expect(JSON.stringify(copy[locale]), locale).not.toMatch(rule);
    }
  });

  it("keeps the guides to the same rules", () => {
    for (const locale of ["tr", "en"] as const) {
      for (const guide of allGuides(locale)) expect(`${guideText(guide)} ${guide.meta.summary}`, guide.slug).not.toMatch(banned);
    }
  });

  it("keeps the guides in the other languages to them too", () => {
    expect(guideLocales).toHaveLength(9);
    for (const locale of guideLocales) {
      const rules = locale === "tr" || locale === "en" ? [] : bannedIn[locale];
      const ui = `${JSON.stringify(chrome[locale])} ${JSON.stringify(guidesUi[locale])} ${guidesMetaText(locale)}`;
      for (const rule of [...rules, price]) expect(ui, `${locale} ui`).not.toMatch(rule);
      for (const guide of allGuides(locale)) {
        const text = `${guideText(guide)} ${guide.meta.title} ${guide.meta.summary}`;
        for (const rule of [...rules, price]) expect(text, `${locale}/${guide.slug}`).not.toMatch(rule);
      }
    }
  });

  it("names no price", () => {
    const pricing = guideLocales.map((l) => JSON.stringify([homeCopy[l].plans, homeCopy[l].faq])).join(" ");
    expect(pricing).not.toMatch(/[₺$€£]|\bTL\b|\bUSD\b|\/\s?(ay|yıl|month|year)/);
  });

  it("says the same things in every language", () => {
    // Languages differ in how many ways of counting fuel they offer (mpg, km per litre)
    const oneUnit = (tools: typeof toolCopy.tr) => ({ ...tools, fuel: { ...tools.fuel, f: { ...tools.fuel.f, units: tools.fuel.f.units.slice(0, 1) } } });
    const shape = (v: unknown): unknown => (Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v);
    expect(shape(legalCopy.en)).toEqual(shape(legalCopy.tr));
    for (const copy of siteCopy) {
      for (const locale of guideLocales) {
        const same = copy === toolCopy ? shape(oneUnit(toolCopy[locale])) : shape(copy[locale]);
        expect(same, locale).toEqual(shape(copy.tr));
      }
    }
  });
});
