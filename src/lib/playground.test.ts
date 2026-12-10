import { describe, expect, it } from "vitest";
import { computeSplit, donutArcs, leftText, parseTyped, pendingSentence, plain, prefill, splitSentence, type SplitState } from "@/lib/playground";

const all = [true, true, true, true];
const state = (over: Partial<SplitState>): SplitState => ({ amount: 218000, payer: 0, mode: 0, included: all, typed: ["", "", "", ""], ...over });
const total = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const nb = (s: string) => s.replace(/\u00a0/g, " ");

describe("playground: equal", () => {
  it("splits evenly", () => {
    const r = computeSplit(state({}), "tr");
    expect(r.shares).toEqual([54500, 54500, 54500, 54500]);
    expect(r.done).toBe(true);
  });

  it("keeps every cent: the odd one stays with the payer, so the others owe the same", () => {
    const r = computeSplit(state({ included: [true, true, true, false] }), "tr");
    expect(r.shares).toEqual([72668, 72666, 72666, 0]);
    expect(total(r.shares)).toBe(218000);
    const ali = computeSplit(state({ amount: 10000, payer: 1, included: [true, true, true, false] }), "tr");
    expect(ali.shares).toEqual([3333, 3334, 3333, 0]);
  });

  it("gives the odd cents to the first people when the payer is not in", () => {
    const r = computeSplit(state({ amount: 10000, payer: 3, included: [true, true, true, false] }), "en");
    expect(r.shares).toEqual([3334, 3333, 3333, 0]);
  });
});

describe("playground: amount", () => {
  it("prefills an even split that adds up", () => {
    expect(prefill({ amount: 218000, mode: 1, included: all }, "tr")).toEqual(["545", "545", "545", "545"]);
    expect(prefill({ amount: 21800, mode: 1, included: all }, "en")).toEqual(["54.50", "54.50", "54.50", "54.50"]);
    const odd = prefill({ amount: 10000, mode: 1, included: [true, false, true, true] }, "tr");
    expect(odd).toEqual(["33,34", "", "33,33", "33,33"]);
    expect(total(odd.map((t) => parseTyped(t, "tr")))).toBe(10000);
  });

  it("says what is left or over", () => {
    const left = computeSplit(state({ mode: 1, typed: ["1.000", "500", "", ""] }), "tr");
    expect(left).toMatchObject({ done: false, left: 68000 });
    expect(nb(pendingSentence(left, 1, "tr"))).toBe("Henüz tamam değil: 680 ₺ kaldı.");
    const over = computeSplit(state({ mode: 1, typed: ["1.000", "1.000", "200,50", ""] }), "tr");
    expect(over.left).toBe(-2050);
    expect(nb(pendingSentence(over, 1, "tr"))).toBe("Henüz tamam değil: 20,50 ₺ fazla.");
    const en = computeSplit(state({ amount: 21800, mode: 1, typed: ["100", "100", "", ""] }), "en");
    expect(pendingSentence(en, 1, "en")).toBe("Not there yet: $18 left.");
    expect(pendingSentence(computeSplit(state({ amount: 21800, mode: 1, typed: ["200", "20.50", "", ""] }), "en"), 1, "en")).toBe("Not there yet: $2.50 over.");
  });

  it("is done when the typed amounts add up", () => {
    const r = computeSplit(state({ mode: 1, typed: ["1.180", "500", "500", "0"] }), "tr");
    expect(r).toMatchObject({ done: true, left: 0, shares: [118000, 50000, 50000, 0] });
  });
});

describe("playground: percent", () => {
  it("prefills percentages that add up to 100", () => {
    expect(prefill({ amount: 218000, mode: 2, included: all }, "tr")).toEqual(["25", "25", "25", "25"]);
    expect(prefill({ amount: 218000, mode: 2, included: [true, true, true, false] }, "en")).toEqual(["33.34", "33.33", "33.33", ""]);
  });

  it("turns percentages into shares that add up to the amount", () => {
    const r = computeSplit(state({ amount: 10000, mode: 2, typed: ["33,34", "33,33", "33,33", ""] }), "tr");
    expect(r.done).toBe(true);
    expect(total(r.shares)).toBe(10000);
    const odd = computeSplit(state({ amount: 100100, mode: 2, typed: ["33,33", "33,33", "33,34", ""] }), "tr");
    expect(total(odd.shares)).toBe(100100);
  });

  it("says what is left or over in percent", () => {
    const left = computeSplit(state({ mode: 2, typed: ["50", "37,5", "", ""] }), "tr");
    expect(leftText(left, 2, "tr")).toBe("%12,5");
    expect(pendingSentence(left, 2, "tr")).toBe("Henüz tamam değil: %12,5 kaldı.");
    const over = computeSplit(state({ mode: 2, typed: ["50", "40", "20", ""] }), "en");
    expect(pendingSentence(over, 2, "en")).toBe("Not there yet: 10% over.");
  });
});

describe("playground: typed text", () => {
  it("reads both notations", () => {
    expect(parseTyped("1.250,5", "tr")).toBe(125050);
    expect(parseTyped("1,250.5", "en")).toBe(125050);
    expect(parseTyped("abc", "tr")).toBe(0);
    expect(parseTyped("-5", "en")).toBe(0);
    expect(plain(54500, "tr")).toBe("545");
    expect(plain(5450, "en")).toBe("54.50");
  });
});

describe("playground: the ring", () => {
  it("fills the circle when done and leaves the rest empty when not", () => {
    const C = 2 * Math.PI * 80;
    const done = donutArcs(computeSplit(state({}), "tr"));
    expect(total(done.map((a) => a.length + 20))).toBeCloseTo(C);
    const half = donutArcs(computeSplit(state({ mode: 2, typed: ["50", "", "", ""] }), "tr"));
    expect(half[0].length).toBeCloseTo(C / 2 - 20);
    expect(half.map((a) => a.on)).toEqual([true, false, false, false]);
    const single = donutArcs(computeSplit(state({ included: [false, true, false, false] }), "tr"));
    expect(single[1].length).toBeCloseTo(C);
  });
});

describe("playground: the sentence", () => {
  const say = (shares: number[], payer: number, locale: "tr" | "en") => nb(splitSentence(shares, payer, locale));
  const eq = [54500, 54500, 54500, 54500];
  const usd = [5450, 5450, 5450, 5450];

  it("Turkish, every shape", () => {
    expect(say(eq, 0, "tr")).toBe("Ali, Leyla ve Sara sana kişi başı 545 ₺ ödeyecek.");
    expect(say(eq, 1, "tr")).toBe("Sen, Leyla ve Sara Ali'ye kişi başı 545 ₺ ödeyeceksiniz.");
    expect(say([109000, 109000, 0, 0], 1, "tr")).toBe("Sen Ali'ye 1.090 ₺ ödeyeceksin.");
    expect(say([109000, 109000, 0, 0], 0, "tr")).toBe("Ali sana 1.090 ₺ ödeyecek.");
    expect(say([0, 109000, 109000, 0], 3, "tr")).toBe("Ali ve Leyla Sara'ya kişi başı 1.090 ₺ ödeyecek.");
    expect(say([118000, 50000, 30000, 20000], 0, "tr")).toBe("Sana Ali 500 ₺, Leyla 300 ₺ ve Sara 200 ₺ ödeyecek.");
    expect(say([118000, 50000, 30000, 20000], 2, "tr")).toBe("Leyla'ya sen 1.180 ₺, Ali 500 ₺ ve Sara 200 ₺ ödeyeceksiniz.");
    expect(say([218000, 0, 0, 0], 0, "tr")).toBe("Bu harcama tek kişinin. Kimse kimseye borçlu değil.");
  });

  it("English, every shape", () => {
    expect(say(usd, 0, "en")).toBe("Ali, Leyla and Sara will each pay you $54.50.");
    expect(say(usd, 1, "en")).toBe("You, Leyla and Sara will each pay Ali $54.50.");
    expect(say([10900, 10900, 0, 0], 1, "en")).toBe("You will pay Ali $109.");
    expect(say([10900, 10900, 0, 0], 0, "en")).toBe("Ali will pay you $109.");
    expect(say([11800, 5000, 3000, 2000], 0, "en")).toBe("Ali will pay $50, Leyla $30 and Sara $20 to you.");
    expect(say([11800, 5000, 3000, 2000], 2, "en")).toBe("You will pay $118, Ali $50 and Sara $20 to Leyla.");
    expect(say([0, 21800, 0, 0], 1, "en")).toBe("This one is on a single person. Nobody owes anybody.");
  });
});
