/**
 * Pure cart logic. The cart is stored in a cookie as `{ [productId]: quantity }`.
 * Prices are never stored client-side; they are always joined from the menu.
 */
export type Cart = Record<string, number>;

export const CART_COOKIE = "cart";
export const MAX_QUANTITY = 99;

/** Parses untrusted cookie input; anything malformed is dropped, never thrown. */
export function parseCart(raw: string | undefined): Cart {
  if (!raw) return {};
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return {};
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(data)
      .filter(
        (entry): entry is [string, number] =>
          Number.isInteger(entry[1]) && entry[1] >= 1,
      )
      .map(([id, qty]) => [id, Math.min(qty, MAX_QUANTITY)]),
  );
}

export function serializeCart(cart: Cart): string {
  return JSON.stringify(cart);
}

export function changeQuantity(cart: Cart, id: string, delta: number): Cart {
  const next = { ...cart };
  const qty = Math.min((next[id] ?? 0) + delta, MAX_QUANTITY);
  if (qty < 1) {
    delete next[id];
  } else {
    next[id] = qty;
  }
  return next;
}

export function removeItem(cart: Cart, id: string): Cart {
  const next = { ...cart };
  delete next[id];
  return next;
}

export interface CartLine<P> {
  product: P;
  quantity: number;
  lineTotal: number;
}

export function countItems(lines: CartLine<unknown>[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

/** Joins the cart with the menu, dropping ids that are not on the menu. */
export function toCartLines<P extends { id: string; price: number }>(
  cart: Cart,
  products: P[],
): CartLine<P>[] {
  return products
    .filter((p) => Object.hasOwn(cart, p.id))
    .map((product) => ({
      product,
      quantity: cart[product.id],
      lineTotal: product.price * cart[product.id],
    }));
}
