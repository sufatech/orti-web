import { describe, expect, it } from "vitest";
import { formatAmountInput, formatMoney } from "@/lib/money";

describe("formatMoney", () => {
  it("writes Turkish lira with a dot for thousands and cents only when needed", () => {
    expect(formatMoney(218000, "tr")).toBe("2.180 ₺");
    expect(formatMoney(54550, "tr")).toBe("545,50 ₺");
  });
  it("writes dollars in English", () => {
    expect(formatMoney(21800, "en")).toBe("$218");
    expect(formatMoney(5450, "en")).toBe("$54.50");
    expect(formatMoney(640000, "en")).toBe("$6,400");
  });
  it("drops the sign for the input field", () => {
    expect(formatAmountInput(218000, "tr")).toBe("2.180");
    expect(formatAmountInput(5450, "en")).toBe("54.50");
  });
});
