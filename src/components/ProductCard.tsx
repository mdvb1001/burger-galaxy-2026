import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/money";
import type { Product } from "@/lib/products";

export function ProductCard({
  product,
  eager = false,
}: {
  product: Product;
  eager?: boolean;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col rounded-2xl bg-surface p-3 shadow-xl shadow-blue-500/30 transition-[translate,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-500/50 focus-visible:outline-2 focus-visible:outline-teal-400 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative h-60 overflow-hidden rounded-xl bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-2 pt-3 pb-1">
        <h2 className="text-lg font-bold">{product.name}</h2>
        <p className="text-xs font-bold uppercase">{formatPrice(product.price)}</p>
        <p className="text-sm opacity-80">{product.description}</p>
      </div>
    </Link>
  );
}
