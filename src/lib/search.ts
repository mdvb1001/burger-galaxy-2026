interface Searchable {
  name: string;
  description: string;
}

export function normalizeQuery(q: string | string[] | null | undefined): string {
  const value = Array.isArray(q) ? q[0] : q;
  return (value ?? "").trim();
}

/** URL of the menu filtered by `query`, or the plain menu when it is blank. */
export function searchHref(query: string): string {
  const q = query.trim();
  return q ? `/?${new URLSearchParams({ q })}` : "/";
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
