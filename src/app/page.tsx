import { Suspense } from "react";
import { ProductGrid, ProductGridSkeleton } from "@/components/ProductGrid";

export default function HomePage({ searchParams }: PageProps<"/">) {
  return (
    <>
      <h1 className="mb-6 text-center text-3xl font-bold">Menu</h1>
      {/* The grid depends on ?q=, so it streams; the heading stays in the static shell. */}
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductGrid searchParams={searchParams} />
      </Suspense>
    </>
  );
}
