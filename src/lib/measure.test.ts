import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { hashCsp, nonceCsp } from "@/lib/csp.mjs";

/** The visit counter (see SiteDocument) must stay off addresses that carry a secret or a personal code. */
const read = (file: string) => fs.readFileSync(path.join(process.cwd(), "src", file), "utf8");

describe("visit counter", () => {
  it("is on the public pages only", () => {
    expect(read("components/root/SiteDocument.tsx")).toContain('{measure && <script src="/_o/o.js" defer />}');
    expect(read("components/root/OpenDocument.tsx")).not.toContain("/_o/");
    expect(read("app/global-not-found.tsx")).toContain("measure={false}");
    for (const area of ["invite", "g", "dashboard"]) expect(read(`app/${area}/layout.tsx`), area).toContain("OpenDocument");
  });

  it("is allowed by the policy of the built pages, to this domain alone", () => {
    const csp = hashCsp(["x"]);
    expect(csp).toMatch(/script-src 'self'/);
    expect(csp).toMatch(/connect-src 'self'/);
    expect(csp).not.toContain("strict-dynamic");
    expect(nonceCsp("n")).toMatch(/connect-src 'self'/);
  });
});
