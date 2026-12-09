import type { Locale } from "@/i18n/translations";

/**
 * App screens shown on the home page, one set per locale under public/images/app/<locale>/.
 * Source: redesign/web-proto/shots-2026-12 (light theme, iPhone 13), resized to 600 px webp.
 * Not used on purpose: 10-pro (demo prices), 13-recurring (past date), 02-groups (truncated labels for now).
 */
export type AppScreen = "add" | "split" | "balances" | "settled" | "invite" | "welcome" | "receipt";

const files: Record<AppScreen, string> = {
  add: "add-expense",
  split: "split",
  balances: "group-detail",
  settled: "record-payment",
  invite: "invite-preview",
  welcome: "welcome",
  receipt: "receipt-scan",
};

export function screenSrc(screen: AppScreen, locale: Locale): string {
  return `/images/app/${locale}/${files[screen]}.webp`;
}

/** Pixel size of every exported screen. */
export const SCREEN_W = 600;
export const SCREEN_H = 1299;
