import { describe, expect, it } from "vitest";
import { filterProducts, normalizeQuery } from "./search";

const products = [
  { name: "Black Burger", description: "Angus beef and cheddar" },
  { name: "Fries with Ketchup", description: "Crispy golden fries" },
  { name: "Chicken Sandwich", description: "Grilled chicken breast" },
];

describe("filterProducts", () => {
  it("returns everything for an empty or blank query", () => {
    expect(filterProducts(products, "")).toEqual(products);
    expect(filterProducts(products, "   ")).toEqual(products);
  });

  it("matches name case-insensitively", () => {
    expect(filterProducts(products, "BURGER")).toEqual([products[0]]);
  });

  it("matches the description", () => {
    expect(filterProducts(products, "crispy")).toEqual([products[1]]);
  });

  it("returns nothing when no product matches", () => {
    expect(filterProducts(products, "salad")).toEqual([]);
  });
});

describe("normalizeQuery", () => {
  it("handles missing, repeated and padded params", () => {
    expect(normalizeQuery(undefined)).toBe("");
    expect(normalizeQuery(["fries", "burger"])).toBe("fries");
    expect(normalizeQuery("  fries ")).toBe("fries");
  });
});
