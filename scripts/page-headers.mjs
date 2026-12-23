/**
 * Runs after `next build`. A page built once is the same for every visitor, so its CSP cannot carry a nonce;
 * instead it names the hash of each inline script in the page. This writes that header into the page's .meta file,
 * from which `next start` and the standalone server send it, with the page's cache lifetime. Fails the build rather than ship a page without a CSP.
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

for (const root of ROOTS) {
  const pages = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".html"));
  if (!pages.length) throw new Error(`No built pages in ${root}`);
  for (const page of pages) {
    const file = path.join(root, page);
    const scripts = [...fs.readFileSync(file, "utf8").matchAll(INLINE)].filter(([, attributes]) => !/type="application\/ld\+json"/.test(attributes));
    const hashes = new Set(scripts.map(([, , code]) => createHash("sha256").update(code).digest("base64")));
    const metaFile = file.replace(/\.html$/, ".meta");
    const meta = JSON.parse(fs.readFileSync(metaFile, "utf8"));
    meta.headers = { ...meta.headers, "content-security-policy": hashCsp([...hashes]) };
    if (!page.startsWith("_")) meta.headers["cache-control"] = CACHE;
    fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2));
  }
  console.log(`Page headers written for ${pages.length} pages in ${root}`);
}
