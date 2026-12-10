/** The "twelve debts, three payments" example on the home page. Amounts in whole currency units. */

export type TangleExpense = { payer: number; total: number };
export type Debt = { from: number; to: number; amount: number };

/** Every expense is split equally by all `people`: everyone but the payer owes the payer one share. */
export function expenseDebts(expenses: TangleExpense[], people: number): Debt[] {
  return expenses.flatMap((e) =>
    Array.from({ length: people }, (_, from) => ({ from, to: e.payer, amount: e.total / people })).filter((d) => d.from !== e.payer),
  );
}

/** What each person is owed (+) or owes (-) once every debt is counted. */
export function netBalances(debts: Debt[], people: number): number[] {
  const net = Array.from({ length: people }, () => 0);
  for (const d of debts) {
    net[d.from] -= d.amount;
    net[d.to] += d.amount;
  }
  return net;
}

/** The fewest payments that clear the balances: the biggest debtor pays the biggest creditor, and so on. */
export function fewestPayments(net: number[]): Debt[] {
  const left = [...net];
  const out: Debt[] = [];
  for (;;) {
    const from = left.indexOf(Math.min(...left));
    const to = left.indexOf(Math.max(...left));
    const amount = Math.min(-left[from], left[to]);
    if (amount <= 0) return out;
    left[from] += amount;
    left[to] -= amount;
    out.push({ from, to, amount });
  }
}

/**
 * The twelve debts laid out as on the page: one column per expense, one row per payment.
 * A row's person owes in every column, except in the column they paid themselves, where "you" (0) owe them.
 */
export function debtGrid(expenses: TangleExpense[], payments: Debt[], people: number): Debt[] {
  return payments.flatMap((p) => expenses.map((e) => ({ from: e.payer === p.from ? 0 : p.from, to: e.payer, amount: e.total / people })));
}

/** Twelve curved arrows between four nodes; each direction bends to its own side so a pair never overlaps. */
export function tanglePaths(nodes: [number, number][]): string[] {
  const bend = 26;
  const r = 42;
  return nodes.flatMap((a, i) =>
    nodes.flatMap((b, j) => {
      if (i === j) return [];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len = Math.hypot(dx, dy);
      const ux = dx / len;
      const uy = dy / len;
      const p = [a[0] + ux * r - uy * 8, a[1] + uy * r + ux * 8, (a[0] + b[0]) / 2 - uy * bend, (a[1] + b[1]) / 2 + ux * bend, b[0] - ux * r - uy * 8, b[1] - uy * r + ux * 8].map(Math.round);
      return [`M${p[0]} ${p[1]} Q${p[2]} ${p[3]} ${p[4]} ${p[5]}`];
    }),
  );
}
