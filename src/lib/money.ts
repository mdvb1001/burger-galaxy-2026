export const TAX_RATE = 0.085;

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(cents: number): string {
  return usd.format(cents / 100);
}

export interface Totals {
  subtotal: number;
  tax: number;
  total: number;
}

/** All amounts are integer cents; tax is rounded once, on the subtotal. */
export function computeTotals(lineTotals: number[]): Totals {
  const subtotal = lineTotals.reduce((sum, cents) => sum + cents, 0);
  const tax = Math.round(subtotal * TAX_RATE);
  return { subtotal, tax, total: subtotal + tax };
}
