import { describe, expect, it } from "vitest";
import { homeCopy } from "@/content/home";
import { debtGrid, expenseDebts, fewestPayments, netBalances, tanglePaths } from "@/lib/tangle";

describe("debt tangle", () => {
  for (const locale of ["tr", "en"] as const) {
    const { expenses } = homeCopy[locale].untangle;
    const unit = locale === "tr" ? 1 : 0.1;
    const debts = expenseDebts(expenses, 4);
    const payments = fewestPayments(netBalances(debts, 4));

    it(`${locale}: four expenses make twelve debts`, () => {
      expect(debts).toHaveLength(12);
      expect(debts.map((d) => d.amount).sort((a, b) => a - b)).toEqual([300, 300, 300, 400, 400, 400, 500, 500, 500, 1600, 1600, 1600].map((n) => Math.round(n * unit)));
    });

    it(`${locale}: the twelve debts net to three payments`, () => {
      expect(netBalances(debts, 4)).toEqual([3600, -1600, -800, -1200].map((n) => Math.round(n * unit)));
      expect(payments).toEqual([
        { from: 1, to: 0, amount: Math.round(1600 * unit) },
        { from: 3, to: 0, amount: Math.round(1200 * unit) },
        { from: 2, to: 0, amount: Math.round(800 * unit) },
      ]);
    });

    it(`${locale}: the grid shows the same twelve debts, a row per payment`, () => {
      const grid = debtGrid(expenses, payments, 4);
      const key = (d: { from: number; to: number; amount: number }) => `${d.from}>${d.to}:${d.amount}`;
      expect(grid.map(key).sort()).toEqual(debts.map(key).sort());
      expect(grid.slice(0, 4).map(key)).toEqual([[1, 0, 1600], [0, 1, 300], [1, 2, 500], [1, 3, 400]].map(([f, t, a]) => `${f}>${t}:${Math.round(a * unit)}`));
    });
  }

  it("draws twelve arrows between four people", () => {
    const paths = tanglePaths([[240, 70], [400, 200], [240, 330], [80, 200]]);
    expect(paths).toHaveLength(12);
    expect(new Set(paths).size).toBe(12);
    expect(paths[0]).toMatch(/^M\d+ \d+ Q\d+ \d+ \d+ \d+$/);
  });
});
