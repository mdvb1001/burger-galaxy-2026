import { Suspense } from "react";
import Link from "next/link";
import { readCart } from "@/lib/cart-cookie";
import { countItems, toCartLines } from "@/lib/cart";
import { getProducts } from "@/lib/products";
import { CartIcon } from "./icons";

async function CartCount() {
  const [cart, products] = await Promise.all([readCart(), getProducts()]);
  const count = countItems(toCartLines(cart, products));
  if (count === 0) return null;

  return (
    <span
      data-testid="cart-count"
      className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-red-600 px-1 text-xs font-semibold text-white"
    >
      {count}
    </span>
  );
}

export function CartLink() {
  return (
    <Link
      href="/cart"
      aria-label="View cart"
      className="relative rounded-full p-2 hover:bg-muted"
    >
      <CartIcon className="size-6" />
      {/* The only per-request read in the nav; it streams so pages stay static. */}
      <Suspense fallback={null}>
        <CartCount />
      </Suspense>
    </Link>
  );
}
