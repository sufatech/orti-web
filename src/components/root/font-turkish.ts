import { Plus_Jakarta_Sans } from "next/font/google";

/** The site font with the Turkish letters preloaded. In its own file, so only the layouts that import it preload them. */
export const turkish = Plus_Jakarta_Sans({ variable: "--font-plus-jakarta-sans", subsets: ["latin", "latin-ext"], display: "swap" });
