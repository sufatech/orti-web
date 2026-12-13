import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { campaignForPath } from "@/lib/routes";
import { storeLinks } from "@/lib/store-links";

describe("store links", () => {
  it("are the plain store links without a campaign", () => {
    expect(storeLinks()).toEqual({ appStore: siteConfig.links.appStore, googlePlay: siteConfig.links.googlePlay });
  });

  it("tag a guide with its Turkish slug", () => {
    const links = storeLinks("odalar-esit-degilse-kira");
    expect(links.appStore).toBe("https://apps.apple.com/app/id6812050509?ct=rehber-odalar-esit-degilse-kira");
    expect(links.googlePlay).toBe(
      "https://play.google.com/store/apps/details?id=app.orti&referrer=utm_source%3Dorti.app%26utm_medium%3Drehber%26utm_campaign%3Dodalar-esit-degilse-kira",
    );
    expect(new URL(links.googlePlay).searchParams.get("referrer")).toBe("utm_source=orti.app&utm_medium=rehber&utm_campaign=odalar-esit-degilse-kira");
  });

  it("tag the hub as rehber", () => {
    const links = storeLinks("rehber");
    expect(links.appStore).toBe("https://apps.apple.com/app/id6812050509?ct=rehber");
    expect(new URL(links.googlePlay).searchParams.get("referrer")).toBe("utm_source=orti.app&utm_medium=rehber&utm_campaign=rehber");
  });
});

describe("campaign of a page", () => {
  it("is the same id for a guide in every language", () => {
    expect(campaignForPath("/rehber/odalar-esit-degilse-kira")).toBe("odalar-esit-degilse-kira");
    expect(campaignForPath("/en/guides/split-rent-unequal-rooms")).toBe("odalar-esit-degilse-kira");
    expect(campaignForPath("/rehber")).toBe("rehber");
    expect(campaignForPath("/en/guides/")).toBe("rehber");
  });

  it("is absent everywhere else", () => {
    for (const path of ["/", "/en", "/tatil-masrafi-bolme", "/contact", "/invite/abc", "/rehber/yok"]) expect(campaignForPath(path)).toBeUndefined();
  });
});
