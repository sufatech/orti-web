import { describe, expect, it } from "vitest";
import { demoLines, demoShares, ME } from "@/lib/demo";

const order = [ME, "a", "b", "c"];

describe("home split demo", () => {
  it("splits equally and keeps every cent", () => {
    const s = demoShares(order, new Set(order), 100);
    expect(Object.values(s).reduce((x, y) => x + y, 0)).toBe(100);
    expect(s).toEqual({ me: 25, a: 25, b: 25, c: 25 });
  });

  it("says who owes you when you paid", () => {
    expect(demoLines(order, new Set(order), ME, 218000)).toEqual([
      { id: "a", kind: "owesYou", cents: 54500 },
      { id: "b", kind: "owesYou", cents: 54500 },
      { id: "c", kind: "owesYou", cents: 54500 },
    ]);
  });

  it("says what you owe when someone else paid, and leaves out who is not in", () => {
    const lines = demoLines(order, new Set([ME, "a", "c"]), "a", 90000);
    expect(lines).toEqual([
      { id: ME, kind: "youOwe", cents: 30000 },
      { id: "c", kind: "owes", cents: 30000 },
    ]);
  });

  it("has no lines when only the payer is in", () => {
    expect(demoLines(order, new Set(["b"]), "b", 5000)).toEqual([]);
  });
});
