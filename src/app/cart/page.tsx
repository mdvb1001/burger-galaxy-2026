import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BackButton } from "@/components/BackButton";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { PendingButton } from "@/components/PendingButton";
import { toCartLines } from "@/lib/cart";
import { readCart } from "@/lib/cart-cookie";
import { computeTotals, formatPrice, TAX_RATE } from "@/lib/money";
import { getProducts } from "@/lib/products";
import { addToCart, decrementItem, removeFromCart } from "./actions";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <section className="mx-auto max-w-3xl rounded-2xl bg-surface p-4 shadow-xl shadow-blue-500/30 sm:p-8">
      <BackButton />
      <h1 className="mb-6 text-center text-3xl font-bold sm:text-4xl">Cart</h1>
      <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-muted" />}>
        <CartContents />
      </Suspense>
    </section>
  );
}

async function CartContents() {
  const [cart, products] = await Promise.all([readCart(), getProducts()]);
  const lines = toCartLines(cart, products);

  if (lines.length === 0) {
    return (
      <p className="py-8 text-center italic">
        Your cart is empty.{" "}
        <Link href="/" className="underline">
          Browse the menu
        </Link>
      </p>
    );
  }

  const { subtotal, tax, total } = computeTotals(lines.map((l) => l.lineTotal));

  return (
    <>
      <ul className="divide-y divide-muted">
        {lines.map(({ product, quantity, lineTotal }) => (
          <li
            key={product.id}
            data-testid="cart-line"
            className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <Link
              href={`/products/${product.slug}`}
              className="flex items-center gap-3"
            >
              <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-muted">
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <span className="font-medium">{product.name}</span>
            </Link>

            <div className="flex items-center gap-2">
              <form action={decrementItem.bind(null, product.id)}>
                <PendingButton aria-label={`Remove one ${product.name}`}>
                  <MinusIcon className="size-4" />
                </PendingButton>
              </form>
              <span
                data-testid="cart-quantity"
                className="w-8 text-center tabular-nums"
              >
                {quantity}
              </span>
              <form action={addToCart.bind(null, product.id)}>
                <PendingButton aria-label={`Add one ${product.name}`}>
                  <PlusIcon className="size-4" />
                </PendingButton>
              </form>
              <span className="w-20 text-right font-medium tabular-nums">
                {formatPrice(lineTotal)}
              </span>
              <form action={removeFromCart.bind(null, product.id)}>
                <PendingButton aria-label={`Remove ${product.name} from cart`}>
                  <TrashIcon className="size-4" />
                </PendingButton>
              </form>
            </div>
          </li>
        ))}
      </ul>

      <dl className="mt-6 ml-auto grid max-w-xs grid-cols-2 gap-y-1 border-t border-muted pt-4 tabular-nums">
        <dt>Subtotal</dt>
        <dd className="text-right">{formatPrice(subtotal)}</dd>
        <dt>Tax ({(TAX_RATE * 100).toFixed(1)}%)</dt>
        <dd className="text-right">{formatPrice(tax)}</dd>
        <dt className="font-bold">Total</dt>
        <dd data-testid="cart-total" className="text-right font-bold">
          {formatPrice(total)}
        </dd>
      </dl>
    </>
  );
}
