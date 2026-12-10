import type { Locale } from "@/i18n/translations";

/**
 * Guide files: front matter + Markdown with four fenced block types (ornek, mesaj, liste, karar).
 * Field keys and enum values are Turkish in both locales; only the fixed headings differ.
 */

export type { Situation } from "@/content/guide-slugs";
import type { Situation } from "@/content/guide-slugs";
export type GuideType = "hesap" | "karar" | "hazirlik";

export type Amount = { name: string; text: string; cents: number };

export type ExampleBlock = {
  kind: "ornek";
  /** Without `tur` the card shows only its sentence. */
  tur?: "esit" | "tutar" | "denge";
  baslik?: string;
  toplam?: string;
  kisiler?: string[];
  pay?: string;
  haric?: string[];
  odeyen?: string;
  paylar?: Amount[];
  satirlar?: Amount[];
  metin: string;
};

export type Block =
  | { kind: "p"; text: string }
  | ExampleBlock
  | { kind: "mesaj"; not?: string; metin: string }
  | { kind: "liste"; baslik?: string; rows: string[] }
  | { kind: "karar"; baslik?: string; rows: { when: string; then: string }[] };

export type GuideMeta = {
  title: string;
  situation: Situation;
  type: GuideType;
  summary: string;
  shortAnswer: string;
  related: string[];
  /** English files name the Turkish guide they pair with. */
  trSlug?: string;
};

export type GuideDoc = {
  meta: GuideMeta;
  parts: { heading: string; blocks: Block[] }[];
  warn?: string;
  orti?: string;
  follow?: { heading: string; text: string };
};

const FIXED: Record<Locale, { orti: string; follow: RegExp; warn: string }> = {
  tr: { orti: "Orti'de böyle", follow: /^Peki ya\b/, warn: "**Dikkat:**" },
  en: { orti: "In Orti", follow: /^What if\b/, warn: "**Heads up:**" },
};

const SYMBOLS = "₺€$£";
const AMOUNT = new RegExp(`^(.+?) ([+-]?(?:[\\d.,]+ [${SYMBOLS}]|[${SYMBOLS}][\\d.,]+))$`);

/** "12.000 ₺", "416,67 ₺", "$1,350", "+$70", "-1.600 ₺" in whole cents. */
export function parseMoney(text: string, locale: Locale): number {
  const sign = text.trim().startsWith("-") ? -1 : 1;
  const digits = text.replace(/[^\d.,]/g, "");
  const normal = locale === "tr" ? digits.replace(/\./g, "").replace(",", ".") : digits.replace(/,/g, "");
  return sign * Math.round(Number(normal) * 100);
}

function pairs(text: string, locale: Locale): Amount[] {
  return text.split(", ").map((item) => {
    const m = AMOUNT.exec(item);
    if (!m) throw new Error(`Not a "name amount" pair: ${item}`);
    return { name: m[1], text: m[2], cents: parseMoney(m[2], locale) };
  });
}

function parseFrontMatter(fm: string): GuideMeta {
  const raw: Record<string, string> = {};
  for (const line of fm.trim().split("\n")) {
    const i = line.indexOf(": ");
    let value = line.slice(i + 2).trim();
    if (value.startsWith('"')) value = value.slice(1, -1).replace(/\\"/g, '"');
    raw[line.slice(0, i)] = value;
  }
  return {
    title: raw.title,
    situation: raw.situation as Situation,
    type: raw.type as GuideType,
    summary: raw.summary,
    shortAnswer: raw.shortAnswer,
    related: raw.related ? raw.related.split(", ") : [],
    ...(raw.trSlug ? { trSlug: raw.trSlug } : {}),
  };
}

function buildBlock(lang: string, lines: string[], locale: Locale): Block[] {
  const fields: Record<string, string> = {};
  const rows: string[] = [];
  for (const line of lines) {
    if (line.startsWith("- ")) rows.push(line.slice(2));
    else {
      const i = line.indexOf(": ");
      if (i > 0) fields[line.slice(0, i)] = line.slice(i + 2);
    }
  }
  const list = (v?: string) => (v ? v.split(", ") : undefined);
  switch (lang) {
    case "ornek":
      return [
        {
          kind: "ornek",
          tur: fields.tur as ExampleBlock["tur"],
          baslik: fields.baslik,
          toplam: fields.toplam,
          kisiler: list(fields.kisiler),
          pay: fields.pay,
          haric: list(fields.haric),
          odeyen: fields.odeyen,
          paylar: fields.paylar ? pairs(fields.paylar, locale) : undefined,
          satirlar: fields.satirlar ? pairs(fields.satirlar, locale) : undefined,
          metin: fields.metin,
        },
      ];
    case "mesaj":
      return [{ kind: "mesaj", not: fields.not, metin: fields.metin }];
    case "liste":
      return [{ kind: "liste", baslik: fields.baslik, rows }];
    case "karar":
      return [
        {
          kind: "karar",
          baslik: fields.baslik,
          rows: rows.map((r) => {
            const [when, then] = r.split(" → ");
            return { when, then };
          }),
        },
      ];
    default:
      // A fence we do not know stays readable: its lines become plain paragraphs.
      return lines.filter((l) => l.trim()).map((text) => ({ kind: "p", text }));
  }
}

export function parseGuide(source: string, locale: Locale): GuideDoc {
  const [, fm, body] = source.split(/^---\n/m);
  const fixed = FIXED[locale];
  const sections: { heading: string; blocks: Block[] }[] = [];
  let warn: string | undefined;
  let fence: { lang: string; lines: string[] } | null = null;

  for (const line of body.trim().split("\n")) {
    if (fence) {
      if (line === "```") {
        sections.at(-1)?.blocks.push(...buildBlock(fence.lang, fence.lines, locale));
        fence = null;
      } else fence.lines.push(line);
    } else if (!line.trim()) continue;
    else if (line.startsWith("```")) fence = { lang: line.slice(3).trim(), lines: [] };
    else if (line.startsWith("## ")) sections.push({ heading: line.slice(3), blocks: [] });
    else if (line.startsWith(fixed.warn)) warn = line.slice(fixed.warn.length).trim();
    else sections.at(-1)?.blocks.push({ kind: "p", text: line });
  }

  const text = (s: { blocks: Block[] }) => s.blocks.flatMap((b) => (b.kind === "p" ? [b.text] : [])).join(" ");
  const orti = sections.find((s) => s.heading === fixed.orti);
  const follow = sections.find((s) => fixed.follow.test(s.heading));
  return {
    meta: parseFrontMatter(fm),
    parts: sections.filter((s) => s !== orti && s !== follow),
    warn,
    orti: orti && text(orti),
    follow: follow && { heading: follow.heading, text: text(follow) },
  };
}

/** Null when the card adds up (or has no numbers), otherwise what is wrong. */
export function exampleError(ex: ExampleBlock, locale: Locale): string | null {
  const sum = (rows: Amount[]) => rows.reduce((a, r) => a + r.cents, 0);
  if (!ex.metin) return "no text";
  switch (ex.tur) {
    case undefined:
      return null;
    case "esit": {
      const people = ex.kisiler ?? [];
      if (!ex.pay || !ex.toplam || !people.length) return "esit needs kisiler, pay and toplam";
      if (parseMoney(ex.pay, locale) * people.length !== parseMoney(ex.toplam, locale)) return "pay x people != toplam";
      if (ex.odeyen && !people.includes(ex.odeyen)) return "odeyen is not in kisiler";
      return null;
    }
    case "tutar":
      if (!ex.paylar || !ex.toplam) return "tutar needs paylar and toplam";
      return sum(ex.paylar) === parseMoney(ex.toplam, locale) ? null : "paylar do not add up to toplam";
    case "denge":
      if (!ex.satirlar) return "denge needs satirlar";
      return sum(ex.satirlar) === 0 ? null : "satirlar do not net to zero";
    default:
      return `unknown tur: ${ex.tur}`;
  }
}

/** Every reader-facing sentence of a guide, for the reading time and the copy guard. */
export function guideText(doc: GuideDoc): string {
  const out = [doc.meta.title, doc.meta.shortAnswer];
  for (const part of doc.parts) {
    out.push(part.heading);
    for (const b of part.blocks) {
      if (b.kind === "p") out.push(b.text);
      else if (b.kind === "liste") out.push(b.baslik ?? "", ...b.rows);
      else if (b.kind === "karar") out.push(b.baslik ?? "", ...b.rows.flatMap((r) => [r.when, r.then]));
      else out.push(b.metin);
    }
  }
  if (doc.warn) out.push(doc.warn);
  if (doc.orti) out.push(doc.orti);
  if (doc.follow) out.push(doc.follow.heading, doc.follow.text);
  return out.join(" ");
}

export function readingMinutes(doc: GuideDoc): number {
  const words = guideText(doc).match(/[0-9A-Za-zÇĞİÖŞÜçğıöşü'’.,%€₺$/÷×=]+/g) ?? [];
  return Math.max(1, Math.round(words.length / 200));
}
