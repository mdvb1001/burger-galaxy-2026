import { cacheLife } from "next/cache";

export async function Footer() {
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-6xl px-4 py-6 text-xs opacity-70 sm:px-8">
      © {year} Burger Galaxy. All rights reserved.
    </footer>
  );
}
