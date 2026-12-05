interface Searchable {
  name: string;
  description: string;
}

export function normalizeQuery(q: string | string[] | undefined): string {
  const value = Array.isArray(q) ? q[0] : q;
  return (value ?? "").trim();
}

export function filterProducts<T extends Searchable>(
  products: T[],
  query: string,
): T[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(needle) ||
      p.description.toLowerCase().includes(needle),
  );
}
