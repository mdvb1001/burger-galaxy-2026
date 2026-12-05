import { Suspense } from "react";
import Link from "next/link";
import { CartLink } from "./CartLink";
import { HomeIcon } from "./icons";
import { Logo } from "./Logo";
import { SearchForm, SearchFormFallback } from "./SearchForm";
import { ThemeToggle } from "./ThemeToggle";

export function NavBar() {
  return (
    <header className="border-b border-muted">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 sm:flex-nowrap sm:px-8">
        <div className="flex items-center gap-3">
          <Logo />
          <Link href="/" aria-label="Home" className="rounded-full p-2 hover:bg-muted">
            <HomeIcon className="size-5" />
          </Link>
        </div>
        <div className="ml-auto flex items-center gap-2 sm:order-last sm:ml-0">
          <ThemeToggle />
          <CartLink />
        </div>
        <div className="w-full sm:ml-auto sm:w-64">
          <Suspense fallback={<SearchFormFallback />}>
            <SearchForm />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
