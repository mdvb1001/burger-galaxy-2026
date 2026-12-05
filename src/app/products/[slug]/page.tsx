import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { BackButton } from "@/components/BackButton";
import { formatPrice } from "@/lib/money";
import { getProductBySlug, getProducts } from "@/lib/products";

type Props = PageProps<"/products/[slug]">;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [product.image] },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <article className="mx-auto max-w-2xl rounded-2xl bg-surface p-4 shadow-xl shadow-blue-500/30 sm:p-6">
      <BackButton />
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </article>
  );
}

async function ProductDetails({ params }: { params: Props["params"] }) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  return (
    <>
      <div className="relative mb-6 h-72 overflow-hidden rounded-xl bg-muted sm:h-96">
        <Image
          src={product.image}
          alt={product.name}
          fill
          preload
          sizes="(max-width: 672px) 100vw, 672px"
          className="object-cover"
        />
      </div>
      <h1 className="mb-4 text-center text-3xl font-bold sm:text-4xl">
        {product.name}
      </h1>
      <p className="mb-2 text-lg font-bold">{formatPrice(product.price)}</p>
      <p className="mb-2">{product.description}</p>
      <p className="mb-6 text-sm font-medium italic">{product.calorie} calories</p>
      <div className="flex justify-center">
        <AddToCartButton productId={product.id} productName={product.name} />
      </div>
    </>
  );
}

/** Mirrors ProductDetails row for row so the swap does not move the page. */
function ProductDetailsSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="mb-6 h-72 rounded-xl bg-muted sm:h-96" />
      <div className="mx-auto mb-4 h-9 w-2/3 rounded bg-muted sm:h-10" />
      <div className="mb-2 h-7 w-20 rounded bg-muted" />
      <div className="mb-2 h-18 rounded bg-muted sm:h-12" />
      <div className="mb-6 h-5 w-28 rounded bg-muted" />
      <div className="mx-auto h-12 w-36 rounded-full bg-muted" />
    </div>
  );
}
