"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Form from "next/form";
import { usePathname, useSearchParams } from "next/navigation";
import { normalizeQuery, searchHref } from "@/lib/search";
import { SearchIcon } from "./icons";

interface SearchFieldProps {
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}

/** GET form to `/?q=`, so from any page Enter lands on the filtered menu. */
function SearchField({ value, onChange, onSubmit }: SearchFieldProps) {
  return (
    <Form action="/" role="search" onSubmit={onSubmit} className="relative w-full">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 opacity-60" />
      <input
        name="q"
        type="search"
        value={value}
        onChange={onChange}
        placeholder="Search"
        aria-label="Search the menu"
        autoComplete="off"
        className="w-full rounded-full border border-muted bg-background py-2 pr-4 pl-9 text-sm outline-none focus:ring-2 focus:ring-teal-400"
      />
    </Form>
  );
}

const isHome = () => window.location.pathname === "/";

/** On the home page the menu filters as you type; elsewhere Enter navigates. */
export function SearchForm() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = pathname === "/" ? normalizeQuery(searchParams.get("q")) : "";
  const [value, setValue] = useState(urlQuery);

  // Follow URL changes made outside the field (links, back button, "Clear search").
  // Next applies our own replaceState calls in a transition, so a lagging
  // `urlQuery` that no longer matches the live URL is skipped rather than
  // overwriting what the user has typed since.
  useEffect(() => {
    const liveQuery = isHome()
      ? normalizeQuery(new URLSearchParams(window.location.search).get("q"))
      : "";
    if (urlQuery === liveQuery) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from the browser URL, an external system
      setValue((current) => (current.trim() === urlQuery ? current : urlQuery));
    }
  }, [urlQuery]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
    if (isHome()) {
      window.history.replaceState(null, "", searchHref(event.target.value));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Already filtered in place; skip the navigation.
    if (isHome()) event.preventDefault();
  }

  return <SearchField value={value} onChange={handleChange} onSubmit={handleSubmit} />;
}

export function SearchFormFallback() {
  return <SearchField />;
}
