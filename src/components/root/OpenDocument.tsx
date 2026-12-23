import type { Viewport } from "next";
import { connection } from "next/server";
import "@/app/globals.css";
import { turkish } from "@/components/root/font-turkish";
import { I18nProvider } from "@/i18n/I18nContext";

export { siteMetadata as metadata } from "@/lib/seo";

export const viewport: Viewport = { themeColor: "#630ED4" };

/**
 * Invite links, group links and the app shell: rendered per request (their CSP carries a fresh nonce, see
 * proxy.ts) and without the marketing site's navigation and styles.
 */
export default async function OpenDocument({ children }: { children: React.ReactNode }) {
  await connection();
  return (
    <html lang="tr" dir="ltr" className={turkish.variable}>
      <body className="antialiased min-h-screen flex flex-col bg-surface text-text-main">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
