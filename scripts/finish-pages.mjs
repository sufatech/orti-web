/**
 * Runs after `next build`, on the pages built once. Two things Next cannot do for them:
 *
 * 1. Headers. A page that is the same for every visitor cannot carry a CSP nonce; instead the CSP names the hash of
 *    each inline script in the page. It goes into the page's .meta file, from which `next start` and the standalone
 *    server send it, with the page's cache lifetime.
 * 2. Cloudflare's Email Address Obfuscation rewrites every address in the HTML, which React then finds different from
 *    what it rendered, so it throws the page away and draws it again. The email_off comments ask it to leave the page alone.
 *
 * Any failure here fails the build.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { hashCsp } from "../src/lib/csp.mjs";

const ROOTS = [".next/server/app", ".next/standalone/.next/server/app"];
/**
 * Next's own value keeps a page in a shared cache for a year. A page names its script files, and those go with
 * the next deploy, so a CDN may keep it for five minutes; browsers ask every time (and mostly get a 304).
 */
const CACHE = "public, max-age=0, s-maxage=300";
const INLINE = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g;
const OFF = "<!--email_off-->";

for (const root of ROOTS) {
  const pages = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".html"));
  if (!pages.length) throw new Error(`No built pages in ${root}`);
  for (const page of pages) {
    const file = path.join(root, page);
    let html = fs.readFileSync(file, "utf8");
    if (!html.includes(OFF)) {
      html = html.replace(/<body[^>]*>/, (body) => body + OFF).replace("</body>", "<!--/email_off--></body>");
      if (!html.includes(OFF) || !html.includes("<!--/email_off-->")) throw new Error(`No <body> in ${file}`);
      fs.writeFileSync(file, html);
    }
    const scripts = [...html.matchAll(INLINE)].filter(([, attributes]) => !/type="application\/ld\+json"/.test(attributes));
    const hashes = new Set(scripts.map(([, , code]) => createHash("sha256").update(code).digest("base64")));
    const metaFile = file.replace(/\.html$/, ".meta");
    const meta = JSON.parse(fs.readFileSync(metaFile, "utf8"));
    meta.headers = { ...meta.headers, "content-security-policy": hashCsp([...hashes]) };
    // 404 and error pages keep Next's no-store
    if (!page.startsWith("_")) meta.headers["cache-control"] = CACHE;
    fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2));
  }
  console.log(`Finished ${pages.length} pages in ${root}`);
}
