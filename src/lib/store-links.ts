import { siteConfig } from "@/config/site";

/**
 * The two store links. With a campaign (a guide's Turkish slug, or "rehber" for the hub) each store
 * is told where the install came from: App Store through `ct`, Google Play through the install referrer.
 */
export function storeLinks(campaign?: string): { appStore: string; googlePlay: string } {
  const { appStore, googlePlay } = siteConfig.links;
  if (!campaign) return { appStore, googlePlay };
  const referrer = `utm_source=${siteConfig.domain}&utm_medium=rehber&utm_campaign=${campaign}`;
  return {
    appStore: `${appStore}?ct=${campaign === "rehber" ? campaign : `rehber-${campaign}`}`,
    googlePlay: `${googlePlay}&referrer=${encodeURIComponent(referrer)}`,
  };
}
