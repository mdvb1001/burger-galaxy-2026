import "server-only";
import { cacheLife, cacheTag } from "next/cache";

const MENU_URL = "https://mcd-burger-api.github.io/data/products.json";

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Price in integer cents. */
  price: number;
  image: string;
  description: string;
  calorie: number;
}

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.id === "string" &&
    typeof p.slug === "string" &&
    typeof p.name === "string" &&
    Number.isInteger(p.price) &&
    typeof p.image === "string" &&
    typeof p.description === "string" &&
    typeof p.calorie === "number"
  );
}

/**
 * The menu is treated as static, so it is fetched once and cached for the
 * `max` profile. Failures throw so the route error boundary handles them
 * instead of rendering an empty menu.
 */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("max");
  cacheTag("menu");

  const res = await fetch(MENU_URL);
  if (!res.ok) {
    throw new Error(`Menu request failed with status ${res.status}`);
  }

  const data: unknown = await res.json();
  const products = (data as { products?: unknown })?.products;
  if (!Array.isArray(products)) {
    throw new Error("Menu response is missing a products array");
  }
  return products.filter(isProduct);
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}
