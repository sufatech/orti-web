import { describe, expect, it } from "vitest";
import { cardName } from "./card";
import { GROUP_CODE_PATTERN, groupCodeSchemeLink, groupCodeUniversalLink, inviteUniversalLink } from "./links";
import { fetchInvitePreview } from "./preview";
import { appleAppSiteAssociation } from "../wellknown";

describe("cardName", () => {
  it("keeps a short name at full size", () => {
    expect(cardName("Kapadokya Gezisi")).toEqual({ text: "Kapadokya Gezisi", fontSize: 92 });
  });

  it("shrinks longer names", () => {
    const mid = cardName("Kapadokya ve Ege Gezisi 2026");
    const long = cardName("Üniversite arkadaşları yaz tatili ortak harcamaları");
    expect(mid.fontSize).toBeLessThan(92);
    expect(long.fontSize).toBeLessThan(mid.fontSize);
    expect(long.text).toBe("Üniversite arkadaşları yaz tatili ortak harcamaları");
  });

  it("cuts at 60 characters with an ellipsis", () => {
    const { text } = cardName("a".repeat(59) + " " + "b".repeat(30));
    expect(text).toBe("a".repeat(59) + "…");
    expect(cardName("x".repeat(60)).text).toBe("x".repeat(60));
    expect(Array.from(cardName("ğ".repeat(80)).text)).toHaveLength(61);
  });
});

describe("links with a base", () => {
  it("builds invite links on the given site", () => {
    expect(inviteUniversalLink("abc", "https://dev.orti.app")).toBe("https://dev.orti.app/invite/abc");
  });

  it("builds group links", () => {
    expect(groupCodeUniversalLink("Ab3dE5gH9k", "https://dev.orti.app")).toBe("https://dev.orti.app/g/Ab3dE5gH9k");
    expect(groupCodeSchemeLink("Ab3dE5gH9k")).toBe("orti://g/Ab3dE5gH9k");
  });

  it("accepts only 10-character base62 group codes", () => {
    for (const code of ["Ab3dE5gH9k", "0123456789"]) expect(GROUP_CODE_PATTERN.test(code)).toBe(true);
    for (const code of ["", "kisa", "12345", "Ab3dE5gH9", "Ab3dE5gH9kX", "Ab3dE5gH9-", "Ab3dE/gH9k"]) expect(GROUP_CODE_PATTERN.test(code)).toBe(false);
  });
});

describe("rate limited preview", () => {
  it("is an error, not an invalid invite", async () => {
    const f = async () => new Response(JSON.stringify({ success: false, error: { code: "RATE_LIMITED" } }), { status: 429 });
    expect(await fetchInvitePreview("abc123XYZ0", f as typeof fetch)).toEqual({ status: "error" });
  });
});

describe("app links", () => {
  it("cover the invite, short invite and group paths", () => {
    const aasa = appleAppSiteAssociation({ appleTeamId: "ABCDE12345", iosBundleId: "app.orti", androidPackage: "app.orti", androidSha256: [] });
    expect(aasa?.applinks.details[0].components).toEqual([{ "/": "/invite/*" }, { "/": "/k/*" }, { "/": "/g/*" }]);
  });
});
