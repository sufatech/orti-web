import { siteConfig } from "@/config/site";

/** `/invite/<token>` also for short `/k/<token>` links: app versions before the short link only claim `/invite/*`. */
export function inviteUniversalLink(token: string, base: string = siteConfig.url): string {
  return `${base}/invite/${encodeURIComponent(token)}`;
}

const SCHEME_PATTERN = /^[a-z][a-z0-9-]*$/;

/** Custom URL scheme of the app for this environment (prod `orti`, dev `orti-dev`, local `orti-local`). */
export function getAppScheme(): string {
  const raw = process.env.ORTI_APP_SCHEME?.trim();
  return raw && SCHEME_PATTERN.test(raw) ? raw : siteConfig.appScheme;
}

export function inviteSchemeLink(token: string): string {
  return `${getAppScheme()}://invite/${encodeURIComponent(token)}`;
}

/** Group share-link code: 10 base62 characters, opaque. */
export const GROUP_CODE_PATTERN = /^[0-9A-Za-z]{10}$/;

export function groupCodeUniversalLink(code: string, base: string = siteConfig.url): string {
  return `${base}/g/${code}`;
}

export function groupCodeSchemeLink(code: string): string {
  return `${getAppScheme()}://g/${code}`;
}

/** Play Store link carrying the invite token as Install Referrer. */
export function playStoreInviteLink(token: string): string {
  const referrer = encodeURIComponent(`invite_token=${token}`);
  return `${siteConfig.links.googlePlay}&referrer=${referrer}`;
}
