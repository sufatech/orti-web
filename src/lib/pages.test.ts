import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { enSlug, guideIds } from "@/content/guide-slugs";
import { alternatePath, localeForPath, publicPages } from "@/lib/pages";
import { routes } from "@/lib/routes";
import { appleAppSiteAssociation, assetLinks } from "@/lib/wellknown";

describe("sitemap", () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);

  it("lists every public page in TR and EN", () => {
    for (const path of [
      "/",
      "/en",
      "/tatil-masrafi-bolme",
      "/en/split-trip-expenses",
      "/ev-arkadasi-fatura",
      "/en/flatmates-bills",
      "/arkadas-grubu-hesap",
      "/en/split-with-friends",
      "/rehber",
      "/en/guides",
      "/rehber/tatile-cikmadan-once",
      "/en/guides/talk-about-money-before-a-trip",
      "/rehber/ev-arkadasi-fatura-duzeni",
      "/en/guides/split-utility-bills-with-flatmates",
      "/iletisim",
      "/contact",
      "/gizlilik-politikasi",
      "/privacy-policy",
      "/kullanim-kosullari",
      "/terms-of-service",
      "/hesap-silme",
      "/delete-account",
      ...guideIds.flatMap((id) => [`/rehber/${id}`, `/en/guides/${enSlug[id]}`]),
    ]) {
      expect(urls).toContain(path === "/" ? "https://orti.app" : `https://orti.app${path}`);
    }
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toHaveLength(2 * (9 + 15));
  });

  it("registers every route, and nothing else", () => {
    expect(publicPages.map((p) => p.id).sort()).toEqual(Object.keys(routes).sort());
    for (const page of publicPages) expect({ tr: page.meta.tr.path, en: page.meta.en?.path }).toEqual(routes[page.id]);
  });

  it("never lists invite or go links", () => {
    expect(urls.some((u) => u.includes("/invite") || u.includes("/go"))).toBe(false);
  });

  it("carries hreflang alternates for paired pages", () => {
    const trip = entries.find((e) => e.url.endsWith("/tatil-masrafi-bolme"));
    expect(trip?.alternates?.languages).toEqual({
      tr: "https://orti.app/tatil-masrafi-bolme",
      en: "https://orti.app/en/split-trip-expenses",
      "x-default": "https://orti.app/tatil-masrafi-bolme",
    });
    for (const entry of entries) {
      const languages = entry.alternates?.languages as Record<string, string>;
      expect([languages.tr, languages.en], entry.url).toContain(entry.url);
      expect(languages["x-default"]).toBe(languages.tr);
    }
  });
});

describe("page metadata limits", () => {
  it("keeps titles <= 60 and descriptions <= 155 and unique", () => {
    const titles: string[] = [];
    const descriptions: string[] = [];
    for (const page of publicPages) {
      for (const m of Object.values(page.meta)) {
        expect(m.title.length, m.title).toBeLessThanOrEqual(60);
        expect(m.description.length, m.description).toBeLessThanOrEqual(155);
        titles.push(m.title);
        descriptions.push(m.description);
      }
    }
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });
});

describe("well-known files", () => {
  it("serve nothing while ids are unknown", () => {
    expect(appleAppSiteAssociation({ appleTeamId: "", iosBundleId: "app.orti", androidPackage: "app.orti", androidSha256: [] })).toBeNull();
    expect(assetLinks({ appleTeamId: "", iosBundleId: "app.orti", androidPackage: "app.orti", androidSha256: [] })).toBeNull();
  });
  it("cover /invite/* once filled", () => {
    const ids = { appleTeamId: "ABCDE12345", iosBundleId: "app.orti", androidPackage: "app.orti", androidSha256: ["AA:BB"] };
    expect(JSON.stringify(appleAppSiteAssociation(ids))).toContain("ABCDE12345.app.orti");
    expect(JSON.stringify(appleAppSiteAssociation(ids))).toContain("/invite/*");
    expect(assetLinks(ids)?.[0].target.sha256_cert_fingerprints).toEqual(["AA:BB"]);
  });
});

describe("language switch paths", () => {
  it("maps paired pages both ways", () => {
    expect(alternatePath("/", "en")).toBe("/en");
    expect(alternatePath("/en", "tr")).toBe("/");
    expect(alternatePath("/gizlilik-politikasi", "en")).toBe("/privacy-policy");
    expect(alternatePath("/en/guides/talk-about-money-before-a-trip/", "tr")).toBe("/rehber/tatile-cikmadan-once");
    expect(alternatePath("/rehber", "en")).toBe("/en/guides");
    expect(alternatePath("/delete-account", "tr")).toBe("/hesap-silme");
    expect(alternatePath("/tatil-masrafi-bolme", "tr")).toBe("/tatil-masrafi-bolme");
  });
  it("has no pair for pages outside the registry", () => {
    expect(alternatePath("/invite/abc", "en")).toBeUndefined();
    expect(alternatePath("/go", "en")).toBeUndefined();
  });
  it("knows the language of every public path", () => {
    expect(localeForPath("/")).toBe("tr");
    expect(localeForPath("/en")).toBe("en");
    expect(localeForPath("/privacy-policy")).toBe("en");
    expect(localeForPath("/hesap-silme")).toBe("tr");
    expect(localeForPath("/invite/abc")).toBeUndefined();
  });
});
