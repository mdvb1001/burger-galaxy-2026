import { getProducts } from "@/lib/products";
import { FilteredProductList, gridClass } from "./FilteredProductList";

/**
 * Sends the whole (cached) menu to the client list, which filters it by `?q=`.
 * The server render is already filtered, so shared links paint correctly;
 * typing on the home page then filters in the browser with no round trip.
 */
export async function ProductGrid() {
  const products = await getProducts();
  return <FilteredProductList products={products} />;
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
