"use client";

import { useSearchParams } from "next/navigation";
import type { Product } from "@/lib/products";
import { filterProducts, normalizeQuery } from "@/lib/search";
import { ProductCard } from "./ProductCard";

export const gridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export function FilteredProductList({ products }: { products: Product[] }) {
  const q = normalizeQuery(useSearchParams().get("q"));
  const visible = filterProducts(products, q);

  return (
    <>
      {q && (
        <p className="mb-6 text-center text-sm" aria-live="polite">
          {visible.length} result{visible.length === 1 ? "" : "s"} for “{q}”.{" "}
          <button
            type="button"
            onClick={() => window.history.replaceState(null, "", "/")}
            className="underline"
          >
            Clear search
          </button>
        </p>
      )}
      {visible.length > 0 ? (
        <ul className={gridClass}>
          {visible.map((product, index) => (
            <li key={product.id}>
              <ProductCard product={product} eager={index < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-12 text-center italic">Nothing on the menu matches that.</p>
      )}
    </>
  );
}
