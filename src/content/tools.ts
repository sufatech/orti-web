import type { GuideLocale } from "@/i18n/translations";
import type { FuelUnit } from "@/lib/calculators";
import type { PageText } from "./page-meta";
import { toolsAr } from "./tools/ar";
import { toolsDe } from "./tools/de";
import { toolsEn } from "./tools/en";
import { toolsEs } from "./tools/es";
import { toolsFr } from "./tools/fr";
import { toolsIt } from "./tools/it";
import { toolsPt } from "./tools/pt";
import { toolsRu } from "./tools/ru";
import { toolsTr } from "./tools/tr";

/** The calculators: free, in the browser, no account. Each answers one search ("split expenses calculator", "rent split calculator", "gas split calculator"). */
export type Tool = "split" | "rent" | "fuel";
export const tools: Tool[] = ["split", "rent", "fuel"];

/** What every calculator page says around its calculator. */
type ToolText<F> = {
  meta: PageText;
  /** Short name, for links. */
  name: string;
  card: string;
  title: string;
  lead: string;
  /** The words inside the calculator. {n}, {from}, {to}, {amount}... are filled in. */
  f: F;
  how: { title: string; text: string }[];
  faq: { q: string; a: string }[];
};

export type SplitFields = Record<"people" | "name" | "person" | "addPerson" | "expenses" | "what" | "amount" | "paidBy" | "sharedBy" | "addExpense" | "result" | "pay" | "even" | "total" | "paid" | "share", string> & { example: string[] };

export type RentFields = Record<"total" | "rooms" | "room" | "size" | "heads" | "addRoom" | "shared" | "sharedHint" | "people" | "person" | "income" | "addPerson" | "name" | "roomName" | "result" | "each", string> & {
  modes: string[];
  example: { total: string; incomes: string[] };
};

export type FuelFields = Record<"unitLabel" | "extras" | "people" | "round" | "driver" | "result" | "used" | "fuelCost" | "total" | "text", string> & {
  /** The ways of counting fuel a language's readers use, the usual one first; `example` is distance, consumption, price. */
  units: { id: FuelUnit; label: string; distance: string; consumption: string; price: string; volume: string; example: string[] }[];
};

export type ToolUi = Record<"title" | "others" | "note" | "clear" | "remove" | "copy" | "copied" | "how" | "faq" | "read", string>;

export type ToolCopy = { ui: ToolUi; split: ToolText<SplitFields>; rent: ToolText<RentFields>; fuel: ToolText<FuelFields> };

export const toolCopy: Record<GuideLocale, ToolCopy> = { tr: toolsTr, en: toolsEn, de: toolsDe, es: toolsEs, fr: toolsFr, it: toolsIt, pt: toolsPt, ru: toolsRu, ar: toolsAr };

/** Guides to read next on each calculator page, by id. */
export const toolGuides: Record<Tool, string[]> = {
  split: ["herkes-ayni-seyi-yapmadiysa", "ortak-tatil-butcesi", "hep-ayni-kisi-oduyorsa"],
  rent: ["odalar-esit-degilse-kira", "ev-arkadasi-fatura-duzeni", "eve-biri-tasininca-ayrilinca"],
  fuel: ["arabayla-yolculuk-masraflari", "tatile-cikmadan-once", "yurt-disinda-farkli-para-birimi"],
};

/** The calculator a guide links to under its short answer, by guide id; only where it does that guide's sum. */
export const guideTool: Partial<Record<string, Tool>> = {
  "herkes-ayni-seyi-yapmadiysa": "split",
  "ortak-tatil-butcesi": "split",
  "hep-ayni-kisi-oduyorsa": "split",
  "kucuk-borclar-birikince": "split",
  "odalar-esit-degilse-kira": "rent",
  "ev-arkadasi-fatura-duzeni": "rent",
  "arabayla-yolculuk-masraflari": "fuel",
};

/** The calculators that fit each situation page. */
export const situationTools = { tatil: ["split", "fuel"], ev: ["rent", "split"], arkadas: ["split"] } as const satisfies Record<string, Tool[]>;
