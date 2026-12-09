import { describe, expect, it } from "vitest";
import { homeCopy } from "@/content/home";
import { landing } from "@/content/landing";

/** Things the app does not have; the site must not promise them. */
const banned = /misafir|guest|pdf/i;

describe("site copy", () => {
  it("promises nothing the app lacks", () => {
    expect(JSON.stringify(homeCopy)).not.toMatch(banned);
    expect(JSON.stringify(landing)).not.toMatch(banned);
  });
});
