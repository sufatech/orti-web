import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { enSlug, guideIds, guideLocales, guideSlug } from "@/content/guide-slugs";
import { languages } from "@/i18n/translations";
import { alternatePath, localeForPath, publicPages } from "@/lib/pages";
import { languagesOf, pathFor, routes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";
import { appleAppSiteAssociation, assetLinks } from "@/lib/wellknown";

describe("sitemap", () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);

  it("lists every public page in each of its languages", () => {
    expect(guideLocales).toEqual(Object.keys(languages));
    for (const path of [
      "/",
      "/en",
      "/tatil-masrafi-bolme",
      "/en/split-trip-expenses",
      "/ev-arkadasi-fatura",
      "/en/flatmates-bills",
      "/arkadas-grubu-hesap",
      "/en/split-with-friends",
      "/ortak-harcama-hesaplama",
      "/en/rent-split-calculator",
      "/de/spritkosten-teilen-rechner",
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
      "/de",
      "/ar",
      "/de/urlaubskosten-teilen",
      "/pt/dividir-contas-da-casa",
      "/ru/split-with-friends",
      "/fr/contact",
      "/es/eliminar-cuenta",
      "/de/guides",
      "/ar/guides",
      "/pt/guides",
      "/ru/guides/talk-about-money-before-a-trip",
      ...guideLocales.filter((l) => l !== "tr" && l !== "en").flatMap((l) => guideIds.map((id) => `/${l}/guides/${guideSlug(l, id)}`)),
    ]) {
      expect(urls).toContain(path === "/" ? "https://orti.app" : `https://orti.app${path}`);
    }
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toHaveLength(2 * 2 + 9 * (6 + 3 + 1 + 15));
  });

  it("registers every route, and nothing else", () => {
    expect(publicPages.map((p) => p.id).sort()).toEqual(Object.keys(routes).sort());
    for (const page of publicPages) expect(Object.fromEntries(Object.entries(page.meta).map(([l, m]) => [l, m.path]))).toEqual(routes[page.id]);
  });

  it("never lists invite or go links", () => {
    expect(urls.some((u) => u.includes("/invite") || u.includes("/go"))).toBe(false);
  });

  it("carries hreflang alternates for the legal texts, which exist in two languages", () => {
    const privacy = entries.find((e) => e.url.endsWith("/gizlilik-politikasi"));
    expect(privacy?.alternates?.languages).toEqual({
      tr: "https://orti.app/gizlilik-politikasi",
      en: "https://orti.app/privacy-policy",
      "x-default": "https://orti.app/privacy-policy",
    });
    for (const entry of entries) {
      const alternates = entry.alternates?.languages as Record<string, string>;
      expect(Object.values(alternates), entry.url).toContain(entry.url);
      expect(alternates["x-default"]).toBe(alternates.en);
    }
  });

  it("links every page but the legal texts to all nine languages, English as the default", () => {
    const tags = Object.values(languages).map((l) => l.tag);
    expect(tags).toContain("pt-BR");
    for (const id of Object.keys(routes).filter((r) => r !== "privacy" && r !== "terms")) {
      const paths = guideLocales.map((l) => pathFor(id, l));
      expect(new Set(paths).size, id).toBe(9);
      for (const path of paths) {
        const entry = entries.find((e) => e.url === absoluteUrl(path));
        const alternates = entry?.alternates?.languages as Record<string, string>;
        expect(Object.keys(alternates).sort(), path).toEqual([...tags, "x-default"].sort());
        expect(alternates["x-default"]).toBe(alternates.en);
        expect(guideLocales.map((l) => alternates[languages[l].tag])).toEqual(paths.map(absoluteUrl));
        // the language menu on the page leads to the same eight siblings
        expect(languagesOf(path)).toEqual(guideLocales);
        expect(guideLocales.map((l) => alternatePath(path, l))).toEqual(paths);
        expect(localeForPath(path)).toBe(guideLocales[paths.indexOf(path)]);
      }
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
    expect(alternatePath("/de/guides", "ar")).toBe("/ar/guides");
    expect(alternatePath("/rehber/tatile-cikmadan-once", "ru")).toBe("/ru/guides/talk-about-money-before-a-trip");
  });
  it("has no pair for pages outside the registry", () => {
    expect(alternatePath("/invite/abc", "en")).toBeUndefined();
    expect(alternatePath("/go", "en")).toBeUndefined();
    expect(alternatePath("/", "de")).toBe("/de");
    expect(alternatePath("/privacy-policy", "de")).toBeUndefined();
    expect(languagesOf("/privacy-policy")).toEqual(["tr", "en"]);
    expect(pathFor("privacy", "de")).toBe(routes.privacy.en);
  });
  it("knows the language of every public path", () => {
    expect(localeForPath("/")).toBe("tr");
    expect(localeForPath("/en")).toBe("en");
    expect(localeForPath("/privacy-policy")).toBe("en");
    expect(localeForPath("/hesap-silme")).toBe("tr");
    expect(localeForPath("/invite/abc")).toBeUndefined();
  });
});
