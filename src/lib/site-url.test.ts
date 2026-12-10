import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "./site-url";

describe("resolveSiteUrl", () => {
  it("prefers a valid SITE_URL", () => {
    expect(resolveSiteUrl("https://dev.orti.app/", "orti.app")).toBe("https://dev.orti.app");
    expect(resolveSiteUrl("http://localhost:3230", null)).toBe("http://localhost:3230");
  });

  it("ignores a SITE_URL that is not an http(s) URL", () => {
    expect(resolveSiteUrl("dev.orti.app", "dev.orti.app")).toBe("https://dev.orti.app");
    expect(resolveSiteUrl("javascript:alert(1)", null)).toBe("https://orti.app");
  });

  it("uses the request host only when it is one of ours", () => {
    expect(resolveSiteUrl(undefined, "dev.orti.app")).toBe("https://dev.orti.app");
    expect(resolveSiteUrl(undefined, "DEV.orti.app:443")).toBe("https://dev.orti.app");
    expect(resolveSiteUrl("", "orti.app")).toBe("https://orti.app");
  });

  it("falls back to production for any other host", () => {
    expect(resolveSiteUrl(undefined, "evil.example")).toBe("https://orti.app");
    expect(resolveSiteUrl(undefined, "dev.orti.app.evil.example")).toBe("https://orti.app");
    expect(resolveSiteUrl(undefined, "localhost:3000")).toBe("https://orti.app");
    expect(resolveSiteUrl(undefined, null)).toBe("https://orti.app");
  });
});
