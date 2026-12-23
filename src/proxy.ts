import { NextRequest, NextResponse } from "next/server";
import { nonceCsp } from "@/lib/csp.mjs";

/**
 * Pages rendered per request (invite links, group links, the app shell): a CSP with a fresh nonce.
 * The public pages are built once, so they cannot carry a nonce; scripts/finish-pages.mjs gives each its own CSP at build time.
 */
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = nonceCsp(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: ["/invite/:path*", "/k/:path*", "/g/:path*", "/dashboard/:path*"],
};
