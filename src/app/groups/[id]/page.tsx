import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { inviteStrings, resolveInviteLocale } from "@/i18n/invite";
import { GROUP_ID_PATTERN, groupSchemeLink, groupUniversalLink } from "@/lib/invite/links";
import { requestSiteUrl } from "@/lib/site-url";
import { OpenInApp } from "@/app/invite/[token]/OpenInApp";
import { StoreButtons } from "@/app/invite/[token]/StoreButtons";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
};

async function loadLocale(searchParams: Props["searchParams"]) {
  const [{ lang }, h] = await Promise.all([searchParams, headers()]);
  return resolveInviteLocale(h.get("accept-language"), lang);
}

// A small text preview on purpose: an own openGraph without images keeps the site's share image out.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const s = inviteStrings[await loadLocale(searchParams)];
  const title = "Orti";
  const description = s.groupDescription;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

/**
 * Landing page of a group link (`/groups/<id>`), for people whose phone did not open the app.
 * It knows nothing about the group: no backend call, and the id is used only in the button's link.
 */
export default async function GroupLinkPage({ params, searchParams }: Props) {
  const [{ id }, locale, siteUrl] = await Promise.all([params, loadLocale(searchParams), requestSiteUrl()]);
  if (!GROUP_ID_PATTERN.test(id)) notFound();
  const s = inviteStrings[locale];

  return (
    <main
      lang={locale}
      className="flex-grow flex flex-col items-center px-4 py-8 bg-[radial-gradient(ellipse_at_top_right,_#7D2AE8_0%,_#630ED4_50%,_#4905A3_100%)]"
    >
      <Link href="/" aria-label={s.home} className="text-white mb-8 mt-2">
        <Logo className="h-9 w-auto" />
      </Link>
      <div className="w-full max-w-md rounded-3xl bg-surface p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)]">
        <div className="space-y-6">
          <div className="space-y-3 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-text-main text-balance">{s.groupTitle}</h1>
            <p className="text-text-muted leading-relaxed">{s.groupBody}</p>
          </div>
          <OpenInApp
            href={groupUniversalLink(id, siteUrl)}
            schemeHref={groupSchemeLink(id)}
            className="flex items-center justify-center h-14 w-full rounded-xl bg-primary text-white text-lg font-semibold shadow-[0_4px_14px_rgba(99,14,212,0.39)] transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {s.openCta}
          </OpenInApp>
          <StoreButtons s={s} />
        </div>
      </div>
    </main>
  );
}
