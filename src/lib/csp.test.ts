import { describe, expect, it } from "vitest";
import { hashCsp, nonceCsp } from "@/lib/csp.mjs";

describe("content security policy", () => {
  const scripts = (csp: string) => csp.split("; ").find((d) => d.startsWith("script-src"));

  it("never allows inline scripts or eval outside `next dev`", () => {
    for (const csp of [nonceCsp("abc"), hashCsp(["x", "y"])]) {
      expect(scripts(csp)).not.toMatch(/unsafe/);
      expect(csp).toContain("frame-ancestors 'none'");
      expect(csp).toContain("object-src 'none'");
    }
    expect(scripts(nonceCsp("abc"))).toBe("script-src 'self' 'nonce-abc' 'strict-dynamic'");
    expect(scripts(hashCsp(["x", "y"]))).toBe("script-src 'self' https://static.cloudflareinsights.com 'sha256-x' 'sha256-y'");
  });
});
