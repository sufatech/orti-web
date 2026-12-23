import { Manrope, Noto_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";

export const jakarta = Plus_Jakarta_Sans({ variable: "--font-plus-jakarta-sans", subsets: ["latin", "latin-ext"], display: "swap" });

// Plus Jakarta Sans has no Russian or Arabic letters. These two fill in for them (see site.css); they are
// not preloaded, so only a page that shows such letters downloads them.
const cyrillic = Manrope({ variable: "--font-cyrillic", subsets: ["cyrillic"], display: "swap", preload: false });
const arabic = Noto_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], display: "swap", preload: false });

/** The class names of the public pages' <html>. */
export const siteFonts = `${jakarta.variable} ${cyrillic.variable} ${arabic.variable}`;
