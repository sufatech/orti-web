import { describe, expect, it } from "vitest";
import { exampleError, parseGuide, parseMoney, readingMinutes } from "@/lib/guide-parser";
import { enSlug, guideIds } from "@/content/guide-slugs";
import { allGuides, guideById } from "@/lib/guides";

const sample = `---
title: "Hesap \\"nasıl\\" bölünür?"
situation: tatil
type: karar
summary: "Özet."
shortAnswer: "Kısa cevap."
related: bir, iki
---

## İlk bölüm

Bir paragraf.

\`\`\`ornek
tur: esit
baslik: Ev
toplam: 12.000 ₺
kisiler: Ece, Mert, Deniz
pay: 4.000 ₺
haric: Can
odeyen: Ece
metin: Üç kişi.
\`\`\`

\`\`\`ornek
tur: tutar
baslik: Yemek
toplam: 3.600 ₺
paylar: Büyük oda 1.100,50 ₺, Sara 2.499,50 ₺
metin: İki pay.
\`\`\`

\`\`\`ornek
tur: denge
baslik: Sonuç
satirlar: Onur +1.400 ₺, Seda -400 ₺, Tolga -1.000 ₺
metin: Denge.
\`\`\`

\`\`\`ornek
metin: Yalnızca cümle.
\`\`\`

## İkinci bölüm

\`\`\`mesaj
not: İlk mesaj
metin: Selam! Payın 450 ₺: havale de olur.
\`\`\`

\`\`\`liste
baslik: Liste
- Bir
- İki
\`\`\`

\`\`\`karar
baslik: Kim öder?
- Tekne turu → Katılanlar
- Ev → Herkes
\`\`\`

\`\`\`tablo
Bilinmeyen blok düz metin kalır.
\`\`\`

**Dikkat:** Unutmayın.

## Orti'de böyle

Uygulama böyle yapar.

## Peki ya olmazsa?

O zaman böyle.
`;

describe("guide parser", () => {
  const doc = parseGuide(sample, "tr");

  it("reads the front matter", () => {
    expect(doc.meta).toEqual({
      title: 'Hesap "nasıl" bölünür?',
      situation: "tatil",
      type: "karar",
      summary: "Özet.",
      shortAnswer: "Kısa cevap.",
      related: ["bir", "iki"],
    });
  });

  it("separates the fixed parts from the numbered sections", () => {
    expect(doc.parts.map((p) => p.heading)).toEqual(["İlk bölüm", "İkinci bölüm"]);
    expect(doc.warn).toBe("Unutmayın.");
    expect(doc.orti).toBe("Uygulama böyle yapar.");
    expect(doc.follow).toEqual({ heading: "Peki ya olmazsa?", text: "O zaman böyle." });
  });

  it("parses every block type", () => {
    const [p, esit, tutar, denge, plain] = doc.parts[0].blocks;
    expect(p).toEqual({ kind: "p", text: "Bir paragraf." });
    expect(esit).toMatchObject({ kind: "ornek", tur: "esit", kisiler: ["Ece", "Mert", "Deniz"], haric: ["Can"], odeyen: "Ece", pay: "4.000 ₺", toplam: "12.000 ₺" });
    expect(tutar).toMatchObject({
      tur: "tutar",
      paylar: [
        { name: "Büyük oda", text: "1.100,50 ₺", cents: 110050 },
        { name: "Sara", text: "2.499,50 ₺", cents: 249950 },
      ],
    });
    expect(denge).toMatchObject({ tur: "denge", satirlar: [{ cents: 140000 }, { cents: -40000 }, { name: "Tolga", text: "-1.000 ₺", cents: -100000 }] });
    expect(plain).toMatchObject({ kind: "ornek", tur: undefined, metin: "Yalnızca cümle." });

    const [mesaj, liste, karar, fallback] = doc.parts[1].blocks;
    expect(mesaj).toEqual({ kind: "mesaj", not: "İlk mesaj", metin: "Selam! Payın 450 ₺: havale de olur." });
    expect(liste).toEqual({ kind: "liste", baslik: "Liste", rows: ["Bir", "İki"] });
    expect(karar).toEqual({ kind: "karar", baslik: "Kim öder?", rows: [{ when: "Tekne turu", then: "Katılanlar" }, { when: "Ev", then: "Herkes" }] });
    expect(fallback).toEqual({ kind: "p", text: "Bilinmeyen blok düz metin kalır." });
  });

  it("matches the fixed headings per locale", () => {
    const en = parseGuide(
      '---\ntitle: "T"\ntrSlug: x\nsituation: ev\ntype: hesap\nsummary: "S"\nshortAnswer: "A"\nrelated: a\n---\n\n## One\n\nText.\n\n**Heads up:** Careful.\n\n## In Orti\n\nApp.\n\n## What if not?\n\nThen.\n',
      "en",
    );
    expect(en.meta.trSlug).toBe("x");
    expect(en.parts).toHaveLength(1);
    expect([en.warn, en.orti, en.follow?.heading]).toEqual(["Careful.", "App.", "What if not?"]);
  });

  it("reads money in both notations", () => {
    expect(parseMoney("12.000 ₺", "tr")).toBe(1200000);
    expect(parseMoney("416,67 ₺", "tr")).toBe(41667);
    expect(parseMoney("-1.600 ₺", "tr")).toBe(-160000);
    expect(parseMoney("120 €", "tr")).toBe(12000);
    expect(parseMoney("$1,350", "en")).toBe(135000);
    expect(parseMoney("$54.50", "en")).toBe(5450);
    expect(parseMoney("+$70", "en")).toBe(7000);
    expect(parseMoney("-$20", "en")).toBe(-2000);
    expect(parseMoney("€120", "en")).toBe(12000);
  });

  it("checks example arithmetic", () => {
    const [, esit, tutar, denge, plain] = doc.parts[0].blocks;
    for (const ex of [esit, tutar, denge, plain]) expect(ex.kind === "ornek" && exampleError(ex, "tr")).toBeNull();
    expect(exampleError({ kind: "ornek", tur: "esit", kisiler: ["A", "B"], pay: "10 ₺", toplam: "30 ₺", metin: "x" }, "tr")).toMatch(/toplam/);
    expect(exampleError({ kind: "ornek", tur: "esit", kisiler: ["A", "B"], pay: "10 ₺", toplam: "20 ₺", odeyen: "C", metin: "x" }, "tr")).toMatch(/odeyen/);
    expect(exampleError({ kind: "ornek", tur: "tutar", toplam: "$30", paylar: [{ name: "A", text: "$10", cents: 1000 }], metin: "x" }, "en")).toMatch(/add up/);
    expect(exampleError({ kind: "ornek", tur: "denge", satirlar: [{ name: "A", text: "+$10", cents: 1000 }], metin: "x" }, "en")).toMatch(/zero/);
  });
});

describe("guides in the repo", () => {
  for (const locale of ["tr", "en"] as const) {
    const guides = allGuides(locale);

    it(`${locale}: all 15 load, in hub order`, () => {
      expect(guides.map((g) => g.id)).toEqual(guideIds);
    });

    it(`${locale}: every example card adds up`, () => {
      let cards = 0;
      for (const g of guides) {
        for (const part of g.parts) {
          for (const b of part.blocks) {
            if (b.kind !== "ornek") continue;
            cards++;
            expect(exampleError(b, locale), `${g.slug}: ${b.baslik ?? b.metin}`).toBeNull();
          }
        }
      }
      expect(cards).toBeGreaterThan(25);
    });

    it(`${locale}: every guide is complete`, () => {
      for (const g of guides) {
        expect(["tatil", "ev", "arkadas"], g.slug).toContain(g.meta.situation);
        expect(["hesap", "karar", "hazirlik"], g.slug).toContain(g.meta.type);
        expect(g.parts.length, g.slug).toBeGreaterThan(0);
        expect(g.follow, g.slug).toBeDefined();
        expect(g.meta.summary.length, g.slug).toBeLessThanOrEqual(155);
        expect(readingMinutes(g), g.slug).toBeGreaterThanOrEqual(1);
        expect(g.meta.related.length, g.slug).toBeGreaterThan(0);
        for (const r of g.meta.related) expect(guides.some((o) => o.slug === r && o !== g), `${g.slug} -> ${r}`).toBe(true);
        for (const part of g.parts) {
          for (const b of part.blocks) {
            if (b.kind === "karar") for (const row of b.rows) expect(row.then, `${g.slug}: ${row.when}`).toBeTruthy();
            if (b.kind === "liste") expect(b.rows.length, g.slug).toBeGreaterThan(0);
            if (b.kind === "mesaj") expect(b.metin, g.slug).toBeTruthy();
          }
        }
      }
    });
  }

  it("pairs every English guide with its Turkish one", () => {
    for (const id of guideIds) {
      expect(guideById("en", id).meta.situation).toBe(guideById("tr", id).meta.situation);
      expect(guideById("tr", id).slug).toBe(id);
      expect(guideById("en", id).slug).toBe(enSlug[id]);
    }
  });
});
