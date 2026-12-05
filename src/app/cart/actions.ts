"use server";

import { changeQuantity, removeItem } from "@/lib/cart";
import { readCart, writeCart } from "@/lib/cart-cookie";
import { getProducts } from "@/lib/products";

// Server Actions are public endpoints: never trust the id the client sends.
async function assertOnMenu(productId: unknown): Promise<string> {
  const products = await getProducts();
  if (typeof productId !== "string" || !products.some((p) => p.id === productId)) {
    throw new Error("Unknown product");
  }
  return productId;
}

// Writing the cookie re-renders the current route, so the badge and cart update
// in the same round trip.
export async function addToCart(productId: string) {
  const id = await assertOnMenu(productId);
  await writeCart(changeQuantity(await readCart(), id, 1));
}

export async function decrementItem(productId: string) {
  const id = await assertOnMenu(productId);
  await writeCart(changeQuantity(await readCart(), id, -1));
}

export async function removeFromCart(productId: string) {
  const id = await assertOnMenu(productId);
  await writeCart(removeItem(await readCart(), id));
}
