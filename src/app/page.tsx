import { Suspense } from "react";
import { ProductGrid, ProductGridSkeleton } from "@/components/ProductGrid";

export default function HomePage() {
  return (
    <>
      <h1 className="mb-6 text-center text-3xl font-bold">Menu</h1>
      {/* The grid reads ?q=, so it renders per request; the heading stays in the static shell. */}
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductGrid />
      </Suspense>
    </>
  );
}
