import { Manrope, Noto_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";

/** Preloads the Latin letters only; the accented extra set (Turkish ğ, ş, ı) still loads when a page shows it. */
export const latin = Plus_Jakarta_Sans({ variable: "--font-plus-jakarta-sans", subsets: ["latin"], display: "swap" });

// Plus Jakarta Sans has no Russian or Arabic letters. These two fill in for them (see site.css); they are
// not preloaded, so only a page that shows such letters downloads them.
export const cyrillic = Manrope({ variable: "--font-cyrillic", subsets: ["cyrillic"], display: "swap", preload: false });
export const arabic = Noto_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], display: "swap", preload: false });
