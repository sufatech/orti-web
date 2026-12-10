/**
 * The guides as routes: which there are, in what order, and their slug in each language.
 * No file access here, so the proxy and client components can import it. The texts are in content/guides.
 */

/** Turkish slug (the guide's id) and English slug, in hub order; the first of each situation gets the wide card. */
export type Situation = "tatil" | "ev" | "arkadas";

export const guideSlugs: Record<Situation, [id: string, en: string][]> = {
  tatil: [
    ["tatile-cikmadan-once", "talk-about-money-before-a-trip"],
    ["ortak-tatil-butcesi", "trip-kitty-or-track-who-paid"],
    ["arabayla-yolculuk-masraflari", "split-fuel-and-tolls-road-trip"],
    ["herkes-ayni-seyi-yapmadiysa", "split-trip-costs-when-not-everyone-joins"],
    ["yurt-disinda-farkli-para-birimi", "split-expenses-in-different-currencies"],
  ],
  ev: [
    ["ev-arkadasi-fatura-duzeni", "split-utility-bills-with-flatmates"],
    ["ortak-market-duzeni", "shared-groceries-with-flatmates"],
    ["odalar-esit-degilse-kira", "split-rent-unequal-rooms"],
    ["eve-biri-tasininca-ayrilinca", "flatmate-moving-in-or-out"],
    ["depozito-ve-ortak-esya", "split-deposit-and-shared-furniture"],
  ],
  arkadas: [
    ["borcu-nazikce-istemek", "ask-a-friend-to-pay-you-back"],
    ["restoranda-esit-mi-yedigini-mi", "split-restaurant-bill-evenly-or-by-order"],
    ["ortak-hediye-para-toplamak", "collect-money-for-group-gift"],
    ["hep-ayni-kisi-oduyorsa", "same-person-always-pays"],
    ["kucuk-borclar-birikince", "settle-small-debts"],
  ],
};

export const situations = Object.keys(guideSlugs) as Situation[];
export const guideIds: string[] = situations.flatMap((s) => guideSlugs[s].map(([id]) => id));
export const enSlug: Record<string, string> = Object.fromEntries(situations.flatMap((s) => guideSlugs[s]));
export const featuredGuideId = "herkes-ayni-seyi-yapmadiysa";
