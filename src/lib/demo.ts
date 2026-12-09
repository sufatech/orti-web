import { splitEqual } from "@/lib/split";

export const ME = "me";

export type DemoLine = { id: string; kind: "owesYou" | "youOwe" | "owes"; cents: number };

/** Equal shares (cents) for the people who are in, in list order; leftover cents go to the first ones. */
export function demoShares(order: string[], included: Set<string>, totalCents: number): Record<string, number> {
  const ins = order.filter((id) => included.has(id));
  const parts = ins.length ? splitEqual(totalCents, ins.length) : [];
  return Object.fromEntries(ins.map((id, i) => [id, parts[i]]));
}

/** One "who owes whom" line per included person who did not pay. */
export function demoLines(order: string[], included: Set<string>, payer: string, totalCents: number): DemoLine[] {
  const shares = demoShares(order, included, totalCents);
  return order
    .filter((id) => included.has(id) && id !== payer && shares[id] > 0)
    .map((id) => ({
      id,
      kind: payer === ME ? "owesYou" : id === ME ? "youOwe" : "owes",
      cents: shares[id],
    }));
}
