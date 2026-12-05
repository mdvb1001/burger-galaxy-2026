"use client";

import { useTransition } from "react";
import toast from "react-hot-toast";
import { addToCart } from "@/app/cart/actions";

export function AddToCartButton({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      try {
        await addToCart(productId);
        toast.success(`Added ${productName} to cart`);
      } catch {
        toast.error(`Could not add ${productName} to cart`);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className="rounded-full bg-foreground px-6 py-3 font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-60"
    >
      {isPending ? "Adding…" : "Add to cart"}
    </button>
  );
}
