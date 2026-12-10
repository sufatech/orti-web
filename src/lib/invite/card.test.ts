import { describe, expect, it } from "vitest";
import { cardName } from "./card";
import { GROUP_ID_PATTERN, groupSchemeLink, groupUniversalLink, inviteUniversalLink } from "./links";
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
    expect(groupUniversalLink("123", "https://dev.orti.app")).toBe("https://dev.orti.app/groups/123");
    expect(groupSchemeLink("123")).toBe("orti://groups/123");
  });

  it("accepts only numeric group ids", () => {
    for (const id of ["1", "123", "9".repeat(18)]) expect(GROUP_ID_PATTERN.test(id)).toBe(true);
    for (const id of ["", "abc", "12a", "-1", "1.5", "9".repeat(19), "12/3"]) expect(GROUP_ID_PATTERN.test(id)).toBe(false);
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
    expect(aasa?.applinks.details[0].components).toEqual([{ "/": "/invite/*" }, { "/": "/k/*" }, { "/": "/groups/*" }]);
  });
});
