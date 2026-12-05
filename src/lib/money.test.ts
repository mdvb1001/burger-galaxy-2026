import { describe, expect, it } from "vitest";
import { computeTotals, formatPrice } from "./money";

describe("formatPrice", () => {
  it("formats integer cents as US dollars", () => {
    expect(formatPrice(499)).toBe("$4.99");
    expect(formatPrice(0)).toBe("$0.00");
    expect(formatPrice(123456)).toBe("$1,234.56");
  });
});

describe("computeTotals", () => {
  it("returns zeros for an empty cart", () => {
    expect(computeTotals([])).toEqual({ subtotal: 0, tax: 0, total: 0 });
  });

  it("rounds tax to whole cents", () => {
    // 1598 * 0.085 = 135.83
    expect(computeTotals([1598])).toEqual({
      subtotal: 1598,
      tax: 136,
      total: 1734,
    });
  });

  it("taxes the subtotal once rather than each line", () => {
    // Per-line rounding would give 42 + 42 = 84; on the subtotal it is 85.
    expect(computeTotals([499, 499]).tax).toBe(85);
  });
});
