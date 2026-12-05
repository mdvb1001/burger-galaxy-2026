import Link from "next/link";
import { getProducts } from "@/lib/products";
import { filterProducts, normalizeQuery } from "@/lib/search";
import { ProductCard } from "./ProductCard";

const gridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export async function ProductGrid({
  searchParams,
}: {
  searchParams: PageProps<"/">["searchParams"];
}) {
  const q = normalizeQuery((await searchParams).q);
  const products = filterProducts(await getProducts(), q);

  return (
    <>
      {q && (
        <p className="mb-6 text-center text-sm" aria-live="polite">
          {products.length} result{products.length === 1 ? "" : "s"} for “{q}”.{" "}
          <Link href="/" className="underline">
            Clear search
          </Link>
        </p>
      )}
      {products.length > 0 ? (
        <ul className={gridClass}>
          {products.map((product, index) => (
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

export function ProductGridSkeleton() {
  return (
    <ul className={gridClass} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <li key={i} className="h-96 animate-pulse rounded-2xl bg-surface" />
      ))}
    </ul>
  );
}
