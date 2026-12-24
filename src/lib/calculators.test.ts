import { describe, expect, it } from "vitest";
import { divide, fuelUsed, parseCents, parseNumber, plainAmount, rentByRoom, settleGroup } from "@/lib/calculators";

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

describe("typed numbers", () => {
  it("reads each language's own way of writing them", () => {
    expect(parseNumber("1.250,5", "tr")).toBe(1250.5);
    expect(parseNumber("1.250", "de")).toBe(1250);
    expect(parseNumber("1,250.5", "en")).toBe(1250.5);
    expect(parseNumber("1,250", "en")).toBe(1250);
    expect(parseNumber("12 800,50", "ru")).toBe(12800.5);
    expect(parseNumber("1.250.000", "tr")).toBe(1250000);
  });
  it("forgives the other decimal mark", () => {
    expect(parseNumber("6.5", "de")).toBe(6.5);
    expect(parseNumber("12.50", "tr")).toBe(12.5);
    expect(parseNumber("6,5", "en")).toBe(6.5);
    expect(parseNumber("1.255", "en")).toBe(1.255);
  });
  it("reads Arabic digits, and nothing else", () => {
    expect(parseNumber("١٢٫٥", "ar")).toBe(12.5);
    for (const text of ["", "abc", "-5", "1e9", "."]) expect(parseNumber(text, "en")).toBe(0);
    expect(parseCents("0.1", "en")).toBe(10);
  });
  it("writes amounts without a currency", () => {
    expect(plainAmount(125050, "tr")).toBe("1.250,50");
    expect(plainAmount(55000, "en")).toBe("550");
  });
});

describe("dividing", () => {
  it("never loses a cent", () => {
    expect(divide(10000, [1, 1, 1])).toEqual([3334, 3333, 3333]);
    expect(divide(100, [1, 0, 1])).toEqual([50, 0, 50]);
    expect(divide(500, [0, 0])).toEqual([0, 0]);
    for (const total of [1, 99, 12345, 999999]) expect(sum(divide(total, [3, 7.5, 0.1, 12]))).toBe(total);
  });
  it("splits by income", () => {
    expect(divide(150000, [3000, 2000])).toEqual([90000, 60000]);
  });
});

describe("group expenses", () => {
  it("says who pays whom", () => {
    const all = [true, true, true];
    const r = settleGroup([{ amount: 60000, payer: 0, shares: all }, { amount: 9000, payer: 1, shares: all }, { amount: 4000, payer: 2, shares: [false, true, true] }], 3);
    expect(r.total).toBe(73000);
    expect(r.paid).toEqual([60000, 9000, 4000]);
    expect(r.share).toEqual([23000, 25000, 25000]);
    expect(r.payments).toEqual([{ from: 2, to: 0, amount: 21000 }, { from: 1, to: 0, amount: 16000 }]);
  });
  it("evens everyone out with fewer payments than people", () => {
    const expenses = Array.from({ length: 23 }, (_, i) => ({ amount: 1000 + i * 337, payer: (i * 5) % 7, shares: Array.from({ length: 7 }, (_, p) => (i + p) % 4 !== 0) }));
    const r = settleGroup(expenses, 7);
    const left = r.paid.map((p, i) => p - r.share[i]);
    for (const p of r.payments) {
      left[p.from] += p.amount;
      left[p.to] -= p.amount;
    }
    expect(left.every((n) => n === 0)).toBe(true);
    expect(r.payments.length).toBeLessThan(7);
  });
  it("asks for nothing when nothing was paid", () => {
    expect(settleGroup([{ amount: 0, payer: 0, shares: [true, true] }], 2).payments).toEqual([]);
  });
});

describe("rent by room", () => {
  it("gives the result of the guide on unequal rooms", () => {
    expect(rentByRoom(150000, [{ size: 20, people: 1 }, { size: 15, people: 1 }, { size: 15, people: 1 }], 50)).toEqual([55000, 47500, 47500]);
  });
  it("counts heads for the shared part when two people share a room", () => {
    expect(rentByRoom(120000, [{ size: 20, people: 2 }, { size: 20, people: 1 }], 50)).toEqual([70000, 50000]);
  });
  it("goes by size alone at 0 percent, by head alone at 100", () => {
    const rooms = [{ size: 30, people: 1 }, { size: 10, people: 1 }];
    expect(rentByRoom(100000, rooms, 0)).toEqual([75000, 25000]);
    expect(rentByRoom(100000, rooms, 250)).toEqual([50000, 50000]);
    expect(rentByRoom(100000, [{ size: 0, people: 1 }], 50)).toEqual([0]);
  });
});

describe("fuel", () => {
  it("knows the four ways of counting it", () => {
    expect(fuelUsed("metric", 450, 7)).toBeCloseTo(31.5);
    expect(fuelUsed("kml", 450, 12)).toBeCloseTo(37.5);
    expect(fuelUsed("us", 300, 30)).toBeCloseTo(10);
    expect(fuelUsed("uk", 200, 40)).toBeCloseTo(22.73, 2);
    expect(fuelUsed("us", 300, 0)).toBe(0);
  });
});
