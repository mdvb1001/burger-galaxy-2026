# Burger Galaxy

A burger ordering app built for the McDonald’s Next.js take-home: browse the menu, search it, view a product, and manage a cart that persists across hard reloads.

**Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Vitest, Playwright.

## Running it

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run build && npm start` | Production build and server |
| `npm run lint` | ESLint (flat config) |
| `npm run typecheck` | Generates route types, then runs `tsc` |
| `npm test` | Vitest unit tests |
| `npm run test:e2e` | Playwright against the production build (run `npm run build` first) |

## Routes

| Route | Rendering |
| --- | --- |
| `/` | Static shell; the product grid renders per request because it reads `?q=`, then filters in the browser as you type |
| `/products/[slug]` | All six pages prerendered at build via `generateStaticParams` |
| `/cart` | Static shell; cart contents stream because they read the cart cookie |

Every page shares a static nav. Its cart badge is the only per-request piece, rendered inside `<Suspense>`.

## Design decisions

### The menu is fetched once and cached

`getProducts()` in [`src/lib/products.ts`](src/lib/products.ts) is the only place that calls the API. It uses `"use cache"` with `cacheLife("max")`, since the brief says the menu is static. Every page, the cart, and the server actions read from that cache. Malformed products are filtered out. A failed request throws, so `error.tsx` shows a retry instead of an empty menu. The cart badge renders in the root layout, which `error.tsx` cannot catch, so it hides itself when the menu is unavailable. `global-error.tsx` is the last-resort fallback.

### Search: the URL is the state, and the browser filters as you type

The search query always lives in the URL as `?q=`, so results are shareable and survive a refresh.

- **On the home page:** the menu filters on every keystroke in the browser. The server sends the whole cached menu (six items, a few KB), and `window.history.replaceState` updates the URL without a request. A server round trip per keystroke would add debouncing, out-of-order responses, and a loading state, all to filter six items that are already on the page. Clearing the field restores the full menu immediately.
- **On any other page:** the field is a `next/form` GET form to `/`, so Enter lands on `/?q=term`. The brief allows this.
- **First paint:** opening or sharing `/?q=fries` is filtered in the server-rendered HTML, because the client list reads `?q=` during server rendering too.

One `filterProducts` function does the matching in both environments: a case-insensitive substring match on name and description. Fuzzy search isn't worth a dependency for six items.

### The cart lives in a cookie, mutated by server actions

The cart is a cookie holding `{ productId: quantity }`. Server actions in [`src/app/cart/actions.ts`](src/app/cart/actions.ts) update it.

- **Why not localStorage or Zustand:** the server can't read localStorage, so the badge and the cart could only render after hydration, and both would flash empty on every hard load. The server reads the cookie, so the first response is already correct.
- **No client state library:** setting a cookie in a server action re-renders the current route, so the badge and cart totals update in the same round trip. The cart page buttons are plain forms and work without JavaScript.
- **Untrusted input:** the cookie holds ids and quantities only, never prices. Each read is parsed defensively: malformed JSON, non-integer, and negative quantities are dropped, quantities are clamped to 99, and unknown ids are removed when the cart is joined with the menu. Server actions check every id against the menu. The cookie is `httpOnly` and `sameSite=lax`.
- **Trade-offs:** every cart change is a server round trip, and cookies are capped at about 4 KB. At real scale the cookie would hold a cart id, with the cart in a database.

### Images are resized by Unsplash, not by Next

Menu photos are 3–4 MB Unsplash originals. Next's built-in optimizer would download and re-encode each one on a cold cache, which took up to 4 seconds per product page. Unsplash is already an image CDN, so a custom `next/image` loader ([`src/lib/image-loader.ts`](src/lib/image-loader.ts)) requests the rendered width directly, as AVIF or WebP, at about 40–60 KB. `next/image` still generates `srcset` and `sizes`. Every image box has a fixed size and a background color, and the product page's loading placeholder mirrors the final layout, so nothing moves when content arrives.

### Money is integer cents

Prices from the API are already in cents. Totals stay in integer cents, tax (8.5%) is rounded once on the subtotal, and formatting uses `Intl.NumberFormat`.

### Known trade-off: unknown product URLs return HTTP 200

`/products/does-not-exist` renders the not-found page with a `noindex` tag, but the status is 200. The product details stream inside `<Suspense>` (so the route can share a prefetched shell), and Next.js commits the status code before `notFound()` runs. A real 404 would require blocking the route on `params` or a proxy lookup. Neither seemed worth it here.

## Testing

- **Unit (Vitest):** pure functions only, in `src/lib/*.test.ts`. Covers cart operations, parsing of tampered cookies, tax rounding, formatting, and search matching.
- **End-to-end (Playwright):** in `e2e/`. Covers filtering as you type, clearing the field, server-rendered results for a shared search link, searching from another page, the "Added {item} to cart" toast and badge, cart persistence across a hard reload, and removal with the trash button.
- **CI:** GitHub Actions runs lint, typecheck, unit tests, and the Playwright suite on every push and pull request.

## Extras

- Dark and light mode (`next-themes`), toggled without a flash because both icons render on the server and CSS picks one.
- Animated logo sparkle in pure CSS. It honors `prefers-reduced-motion`.
- Per-product `<title>`, description, and Open Graph image.
