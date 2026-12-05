import { Suspense } from "react";
import { CartLink } from "./CartLink";
import { Logo } from "./Logo";
import { SearchForm, SearchFormFallback } from "./SearchForm";
import { ThemeToggle } from "./ThemeToggle";

export function NavBar() {
  return (
    <header className="border-b border-muted">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4 sm:flex-nowrap sm:px-8">
        <Logo />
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
