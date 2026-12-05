"use client";

import Form from "next/form";
import { usePathname, useSearchParams } from "next/navigation";
import { SearchIcon } from "./icons";

interface SearchFieldProps {
  defaultValue?: string;
}

/**
 * GET form to `/?q=`. On the home page it filters the menu in place; from any
 * other page it navigates to the filtered menu.
 */
function SearchField({ defaultValue = "" }: SearchFieldProps) {
  return (
    <Form action="/" role="search" className="relative w-full">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 opacity-60" />
      <input
        key={defaultValue}
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="Search"
        aria-label="Search the menu"
        className="w-full rounded-full border border-muted bg-background py-2 pr-4 pl-9 text-sm outline-none focus:ring-2 focus:ring-teal-400"
      />
    </Form>
  );
}

/** Reads the current query so the field reflects it; needs a Suspense parent. */
export function SearchForm() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const q = pathname === "/" ? (searchParams.get("q") ?? "") : "";
  return <SearchField defaultValue={q} />;
}

export function SearchFormFallback() {
  return <SearchField />;
}
