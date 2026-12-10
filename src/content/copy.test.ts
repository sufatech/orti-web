import { describe, expect, it } from "vitest";
import { chrome } from "@/content/chrome";
import { guidesUi } from "@/content/guides-ui";
import { homeCopy } from "@/content/home";
import { contactCopy, deleteCopy, legalCopy } from "@/content/pages-copy";
import { situationCopy } from "@/content/situations";
import { guideText } from "@/lib/guide-parser";
import { allGuides } from "@/lib/guides";

/**
 * Things the app does not have, and words the site does not use; marketing copy and guides must stay clear of them.
 * The legal texts (MDX) are exempt: they are written by their own rules.
 */
const banned = /hedef|\bgoals?\b|cüzdan|wallet|misafir|guest|magic link|passwordless|şifresiz|—|içki|alkol/i;

describe("site copy", () => {
  it("promises nothing the app lacks", () => {
    for (const copy of [chrome, homeCopy, situationCopy, guidesUi, contactCopy, deleteCopy, legalCopy]) {
      expect(JSON.stringify(copy)).not.toMatch(banned);
    }
  });

  it("keeps the guides to the same rules", () => {
    for (const locale of ["tr", "en"] as const) {
      for (const guide of allGuides(locale)) expect(`${guideText(guide)} ${guide.meta.summary}`, guide.slug).not.toMatch(banned);
    }
  });

  it("names no price", () => {
    const pricing = [homeCopy.tr.plans, homeCopy.en.plans, homeCopy.tr.faq, homeCopy.en.faq].map((c) => JSON.stringify(c)).join(" ");
    expect(pricing).not.toMatch(/[₺$€£]|\bTL\b|\bUSD\b|\/\s?(ay|yıl|month|year)/);
  });

  it("says the same things in both languages", () => {
    const shape = (v: unknown): unknown => (Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v);
    for (const copy of [chrome, homeCopy, situationCopy, guidesUi, contactCopy, deleteCopy, legalCopy] as Record<"tr" | "en", unknown>[]) {
      expect(shape(copy.en)).toEqual(shape(copy.tr));
    }
  });
});
