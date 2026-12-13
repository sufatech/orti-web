import type { GuideLocale } from "@/i18n/translations";

/**
 * Guide files: front matter + Markdown with four fenced block types (ornek, mesaj, liste, karar).
 * Field keys and enum values are Turkish in every language; only the fixed headings differ.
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
  /** Every language but Turkish names the Turkish guide it pairs with. */
  trSlug?: string;
};

export type GuideDoc = {
  meta: GuideMeta;
  parts: { heading: string; blocks: Block[] }[];
  warn?: string;
  orti?: string;
  follow?: { heading: string; text: string };
};

/** The three fixed pieces of a guide: the "In Orti" heading, how the closing question begins, the warning label. */
const FIXED: Record<GuideLocale, { orti: string; follow: string; warn: string }> = {
  tr: { orti: "Orti'de böyle", follow: "Peki ya", warn: "**Dikkat:**" },
  en: { orti: "In Orti", follow: "What if", warn: "**Heads up:**" },
  de: { orti: "In Orti", follow: "Und was, wenn", warn: "**Achtung:**" },
  es: { orti: "En Orti", follow: "¿Y si", warn: "**Ojo:**" },
  fr: { orti: "Dans Orti", follow: "Et si", warn: "**Attention :**" },
  it: { orti: "Su Orti", follow: "E se", warn: "**Attenzione:**" },
  pt: { orti: "No Orti", follow: "E se", warn: "**Atenção:**" },
  ru: { orti: "В Orti", follow: "А если", warn: "**Важно:**" },
  ar: { orti: "في Orti", follow: "ماذا لو", warn: "**تنبيه:**" },
};

const SYMBOL = "(?:R\\$|[₺€$£₽])";
const NUMBER = "\\d[\\d.,\\s]*";
const AMOUNT = new RegExp(`^(.+?)\\s([+\\-−]?(?:${NUMBER}${SYMBOL}|${SYMBOL}\\s?${NUMBER}))$`);

/**
 * An amount in whole cents, however the language writes it: "12.000 ₺", "416,67 ₺", "$1,350", "+$70",
 * "1 350 €", "R$ 54,50", "5 450 ₽", "−70 €". A comma or point followed by exactly two last digits is the
 * decimal mark; every other one groups thousands.
 */
export function parseMoney(text: string): number {
  const sign = /^\s*[-−]/.test(text) ? -1 : 1;
  const digits = text.replace(/[^\d.,]/g, "");
  const cents = /[.,](\d{2})$/.exec(digits);
  const whole = (cents ? digits.slice(0, -3) : digits).replace(/[.,]/g, "");
  return sign * (Number(whole) * 100 + (cents ? Number(cents[1]) : 0));
}

function pairs(text: string): Amount[] {
  return text.split(", ").map((item) => {
    const m = AMOUNT.exec(item);
    if (!m) throw new Error(`Not a "name amount" pair: ${item}`);
    return { name: m[1], text: m[2], cents: parseMoney(m[2]) };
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

function buildBlock(lang: string, lines: string[]): Block[] {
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
          paylar: fields.paylar ? pairs(fields.paylar) : undefined,
          satirlar: fields.satirlar ? pairs(fields.satirlar) : undefined,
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

export function parseGuide(source: string, locale: GuideLocale): GuideDoc {
  const [, fm, body] = source.split(/^---\n/m);
  const fixed = FIXED[locale];
  const sections: { heading: string; blocks: Block[] }[] = [];
  let warn: string | undefined;
  let fence: { lang: string; lines: string[] } | null = null;

  // The fixed strings are matched with plain spaces; French sets a no-break space before its colon.
  const plain = (text: string) => text.replace(/[  ]/g, " ");

  for (const line of body.trim().split("\n")) {
    if (fence) {
      if (line === "```") {
        sections.at(-1)?.blocks.push(...buildBlock(fence.lang, fence.lines));
        fence = null;
      } else fence.lines.push(line);
    } else if (!line.trim()) continue;
    else if (line.startsWith("```")) fence = { lang: line.slice(3).trim(), lines: [] };
    else if (line.startsWith("## ")) sections.push({ heading: line.slice(3), blocks: [] });
    else if (plain(line).startsWith(fixed.warn)) warn = line.slice(fixed.warn.length).trim();
    else sections.at(-1)?.blocks.push({ kind: "p", text: line });
  }

  const text = (s: { blocks: Block[] }) => s.blocks.flatMap((b) => (b.kind === "p" ? [b.text] : [])).join(" ");
  const orti = sections.find((s) => plain(s.heading) === fixed.orti);
  const follow = sections.find((s) => plain(s.heading).startsWith(fixed.follow));
  return {
    meta: parseFrontMatter(fm),
    parts: sections.filter((s) => s !== orti && s !== follow),
    warn,
    orti: orti && text(orti),
    follow: follow && { heading: follow.heading, text: text(follow) },
  };
}

/** Null when the card adds up (or has no numbers), otherwise what is wrong. */
export function exampleError(ex: ExampleBlock): string | null {
  const sum = (rows: Amount[]) => rows.reduce((a, r) => a + r.cents, 0);
  if (!ex.metin) return "no text";
  switch (ex.tur) {
    case undefined:
      return null;
    case "esit": {
      const people = ex.kisiler ?? [];
      if (!ex.pay || !ex.toplam || !people.length) return "esit needs kisiler, pay and toplam";
      if (parseMoney(ex.pay) * people.length !== parseMoney(ex.toplam)) return "pay x people != toplam";
      if (ex.odeyen && !people.includes(ex.odeyen)) return "odeyen is not in kisiler";
      return null;
    }
    case "tutar":
      if (!ex.paylar || !ex.toplam) return "tutar needs paylar and toplam";
      return sum(ex.paylar) === parseMoney(ex.toplam) ? null : "paylar do not add up to toplam";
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
  const words = guideText(doc).match(/[\p{L}\p{N}'’.,%€₺$/÷×=]+/gu) ?? [];
  return Math.max(1, Math.round(words.length / 200));
}

/**
 * The letters inside a person's avatar: the first two of the name. Arabic gets one, since its letters
 * join, and the article is skipped so that "الغرفة" and "الشرفة" do not both come out as "ال".
 */
export function initials(name: string): string {
  if (name === "Sen") return "Sn";
  if (!/^\p{Script=Arabic}/u.test(name)) return Array.from(name).slice(0, 2).join("");
  const word = name.replace(/^ال(?=\p{Script=Arabic}{2})/u, "");
  return [...new Intl.Segmenter("ar", { granularity: "grapheme" }).segment(word)][0].segment;
}
