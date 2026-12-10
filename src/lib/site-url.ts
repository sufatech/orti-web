import { headers } from "next/headers";
import { siteConfig } from "@/config/site";

const OWN_HOSTS = ["orti.app", "dev.orti.app"];

/**
 * Public origin of this deployment, decided when the request arrives (a NEXT_PUBLIC_* value is
 * frozen at build time, so one image cannot serve both dev and prod with it).
 * Order: SITE_URL env, then the request host when it is one of ours, then production.
 */
export function resolveSiteUrl(envUrl: string | undefined, host: string | null): string {
  if (envUrl && /^https?:\/\//.test(envUrl) && URL.canParse(envUrl)) return new URL(envUrl).origin;
  const name = (host ?? "").toLowerCase().replace(/:\d+$/, "");
  return OWN_HOSTS.includes(name) ? `https://${name}` : siteConfig.url;
}

export async function requestSiteUrl(): Promise<string> {
  const h = await headers();
  return resolveSiteUrl(process.env.SITE_URL, h.get("x-forwarded-host") ?? h.get("host"));
}
