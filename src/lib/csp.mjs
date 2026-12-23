// Plain JavaScript, because scripts/page-headers.mjs runs it with the Node of the Docker image as well.

/** Everything but scripts. Inline styles stay allowed: the animations set style attributes, which take no nonce or hash. */
const BASE = [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
];

/**
 * For pages rendered per request. `next dev` needs eval, inline scripts and its websocket, and runs over plain HTTP.
 * @param {string} nonce
 */
export function nonceCsp(nonce) {
  if (process.env.NODE_ENV === "development") return [...BASE, "script-src 'self' 'unsafe-inline' 'unsafe-eval'", "connect-src 'self' ws: wss:"].join("; ");
  return [...BASE, `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`, "upgrade-insecure-requests"].join("; ");
}

/**
 * For pages built once: the site's own files plus exactly the inline scripts that are in the built page.
 * @param {string[]} hashes
 */
export function hashCsp(hashes) {
  return [...BASE, ["script-src 'self'", ...hashes.map((h) => `'sha256-${h}'`)].join(" "), "upgrade-insecure-requests"].join("; ");
}
