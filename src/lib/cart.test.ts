import { describe, expect, it } from "vitest";
import {
  changeQuantity,
  countItems,
  MAX_QUANTITY,
  parseCart,
  removeItem,
  serializeCart,
  toCartLines,
} from "./cart";

describe("parseCart", () => {
  it("returns an empty cart for missing or malformed input", () => {
    expect(parseCart(undefined)).toEqual({});
    expect(parseCart("")).toEqual({});
    expect(parseCart("not json")).toEqual({});
    expect(parseCart("[1,2]")).toEqual({});
    expect(parseCart("null")).toEqual({});
    expect(parseCart("42")).toEqual({});
  });

  it("drops non-integer, zero and negative quantities", () => {
    expect(parseCart('{"1":2,"2":0,"3":-1,"4":1.5,"5":"3","6":null}')).toEqual({
      "1": 2,
    });
  });

  it("clamps quantities to the maximum", () => {
    expect(parseCart('{"1":5000}')).toEqual({ "1": MAX_QUANTITY });
  });

  it("does not let a __proto__ key change the prototype", () => {
    const cart = parseCart('{"__proto__":{"polluted":true},"1":1}');
    expect(Object.getPrototypeOf(cart)).toBe(Object.prototype);
    expect(cart).toEqual({ "1": 1 });
  });

  it("round-trips with serializeCart", () => {
    const cart = { "1": 2, "3": 1 };
    expect(parseCart(serializeCart(cart))).toEqual(cart);
  });
});

describe("changeQuantity", () => {
  it("adds a new item and increments an existing one", () => {
    expect(changeQuantity({}, "1", 1)).toEqual({ "1": 1 });
    expect(changeQuantity({ "1": 1 }, "1", 1)).toEqual({ "1": 2 });
  });

  it("removes the item when the quantity reaches zero", () => {
    expect(changeQuantity({ "1": 1, "2": 1 }, "1", -1)).toEqual({ "2": 1 });
  });

  it("ignores decrementing an item that is not in the cart", () => {
    expect(changeQuantity({ "2": 1 }, "1", -1)).toEqual({ "2": 1 });
  });

  it("caps at the maximum quantity", () => {
    expect(changeQuantity({ "1": MAX_QUANTITY }, "1", 1)).toEqual({
      "1": MAX_QUANTITY,
    });
  });

  it("does not mutate the input", () => {
    const cart = { "1": 1 };
    changeQuantity(cart, "1", 1);
    expect(cart).toEqual({ "1": 1 });
  });
});

describe("removeItem", () => {
  it("removes the whole line", () => {
    expect(removeItem({ "1": 3, "2": 1 }, "1")).toEqual({ "2": 1 });
  });
});

describe("toCartLines", () => {
  const products = [
    { id: "1", price: 499 },
    { id: "2", price: 599 },
  ];

  it("joins quantities with menu prices in menu order", () => {
    expect(toCartLines({ "2": 2, "1": 1 }, products)).toEqual([
      { product: products[0], quantity: 1, lineTotal: 499 },
      { product: products[1], quantity: 2, lineTotal: 1198 },
    ]);
  });

  it("drops ids that are not on the menu", () => {
    const lines = toCartLines({ "1": 1, "999": 4 }, products);
    expect(lines).toHaveLength(1);
    expect(countItems(lines)).toBe(1);
  });
});
