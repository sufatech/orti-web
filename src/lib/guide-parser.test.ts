import { describe, expect, it } from "vitest";
import { exampleError, parseGuide, parseMoney, readingMinutes } from "@/lib/guide-parser";
import { initials } from "@/lib/initials";
import { guideIds, guideLocales, guideSlug } from "@/content/guide-slugs";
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
    expect(parseMoney("12.000 ₺")).toBe(1200000);
    expect(parseMoney("416,67 ₺")).toBe(41667);
    expect(parseMoney("-1.600 ₺")).toBe(-160000);
    expect(parseMoney("120 €")).toBe(12000);
    expect(parseMoney("$1,350")).toBe(135000);
    expect(parseMoney("$54.50")).toBe(5450);
    expect(parseMoney("+$70")).toBe(7000);
    expect(parseMoney("-$20")).toBe(-2000);
    expect(parseMoney("€120")).toBe(12000);
  });

  it("reads money as each language writes it", () => {
    expect(parseMoney("54,50 €")).toBe(5450);
    expect(parseMoney("1.350 €")).toBe(135000);
    expect(parseMoney("1 350 €")).toBe(135000);
    expect(parseMoney("1\u00a0350,50\u00a0€")).toBe(135050);
    expect(parseMoney("1\u202f350 €")).toBe(135000);
    expect(parseMoney("R$ 54,50")).toBe(5450);
    expect(parseMoney("R$ 1.350")).toBe(135000);
    expect(parseMoney("5 450 ₽")).toBe(545000);
    expect(parseMoney("−70 €")).toBe(-7000);
    expect(parseMoney("+R$ 70")).toBe(7000);
    expect(parseMoney("-R$ 20,50")).toBe(-2050);
  });

  it("splits name and amount in every notation", () => {
    const card = (paylar: string) => {
      const doc = parseGuide(`---\ntitle: "T"\nsituation: ev\ntype: hesap\nsummary: "S"\nshortAnswer: "A"\nrelated: a\n---\n\n## One\n\n\`\`\`ornek\ntur: tutar\ntoplam: 0\npaylar: ${paylar}\nmetin: x\n\`\`\`\n`, "en");
      const block = doc.parts[0].blocks[0];
      return block.kind === "ornek" ? block.paylar?.map((r) => [r.name, r.text, r.cents]) : undefined;
    };
    expect(card("Großes Zimmer 1.100,50 €, Sara 2 499,50 €")).toEqual([["Großes Zimmer", "1.100,50 €", 110050], ["Sara", "2 499,50 €", 249950]]);
    expect(card("Ana R$ 1.100, Léo -R$ 54,50")).toEqual([["Ana", "R$ 1.100", 110000], ["Léo", "-R$ 54,50", -5450]]);
    expect(card("Аня +5 450 ₽, Олег −5 450 ₽")).toEqual([["Аня", "+5 450 ₽", 545000], ["Олег", "−5 450 ₽", -545000]]);
    expect(card("Room 2 $1,350, Ali +$70")).toEqual([["Room 2", "$1,350", 135000], ["Ali", "+$70", 7000]]);
  });

  it("checks example arithmetic", () => {
    const [, esit, tutar, denge, plain] = doc.parts[0].blocks;
    for (const ex of [esit, tutar, denge, plain]) expect(ex.kind === "ornek" && exampleError(ex)).toBeNull();
    expect(exampleError({ kind: "ornek", tur: "esit", kisiler: ["A", "B"], pay: "10 ₺", toplam: "30 ₺", metin: "x" })).toMatch(/toplam/);
    expect(exampleError({ kind: "ornek", tur: "esit", kisiler: ["A", "B"], pay: "10 ₺", toplam: "20 ₺", odeyen: "C", metin: "x" })).toMatch(/odeyen/);
    expect(exampleError({ kind: "ornek", tur: "tutar", toplam: "$30", paylar: [{ name: "A", text: "$10", cents: 1000 }], metin: "x" })).toMatch(/add up/);
    expect(exampleError({ kind: "ornek", tur: "denge", satirlar: [{ name: "A", text: "+$10", cents: 1000 }], metin: "x" })).toMatch(/zero/);
  });
});

describe("guides in the repo", () => {
  for (const locale of guideLocales) {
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
            expect(exampleError(b), `${g.slug}: ${b.baslik ?? b.metin}`).toBeNull();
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

  it("has every guide in every language, built the same way", () => {
    const shape = (g: ReturnType<typeof guideById>) => g.parts.map((part) => part.blocks.map((b) => (b.kind === "ornek" ? `ornek:${b.tur ?? ""}` : b.kind)).join(","));
    for (const id of guideIds) {
      const tr = guideById("tr", id);
      const en = guideById("en", id);
      for (const locale of guideLocales) {
        const g = guideById(locale, id);
        expect(g.slug, `${locale} ${id}`).toBe(guideSlug(locale, id));
        expect([g.meta.situation, g.meta.type], `${locale} ${id}`).toEqual([tr.meta.situation, tr.meta.type]);
        expect([!!g.warn, !!g.orti, !!g.follow], `${locale} ${id}`).toEqual([!!en.warn, !!en.orti, !!en.follow]);
        if (locale !== "tr") expect(shape(g), `${locale} ${id}`).toEqual(shape(en));
      }
    }
  });

  it("names the files exactly as the routes do", () => {
    for (const locale of guideLocales) expect(allGuides(locale).map((g) => g.slug).sort()).toEqual(guideIds.map((id) => guideSlug(locale, id)).sort());
  });
});

describe("avatar initials", () => {
  it("takes two letters of a Latin or Cyrillic name", () => {
    expect(initials("Deniz")).toBe("De");
    expect(initials("Sen")).toBe("Sn");
    expect(initials("Öykü")).toBe("Öy");
    expect(initials("Большая комната")).toBe("Бо");
  });
  it("takes one letter of an Arabic name, after the article", () => {
    expect(initials("عمر")).toBe("ع");
    expect(initials("الغرفة الكبيرة")).toBe("غ");
    expect(initials("الشرفة")).toBe("ش");
    expect(initials("آدم")).toBe("آ");
    expect(initials("إلياس")).toBe("إ");
    expect(initials("ال")).toBe("ا");
  });
});
