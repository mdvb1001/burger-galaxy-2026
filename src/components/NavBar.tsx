import { Suspense } from "react";
import { CartLink } from "./CartLink";
import { Logo } from "./Logo";
import { SearchForm, SearchFormFallback } from "./SearchForm";
import { ThemeToggle } from "./ThemeToggle";

export function NavBar() {
  return (
    <header className="border-b border-muted">
      <nav className="mx-auto grid max-w-6xl grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 px-4 py-4 sm:grid-cols-[auto_1fr_auto] sm:px-8">
        <Logo />
        <div className="flex items-center justify-end gap-2 sm:order-last">
          <ThemeToggle />
          <CartLink />
        </div>
        <div className="col-span-2 sm:col-span-1 sm:mx-auto sm:w-full sm:max-w-md">
          <Suspense fallback={<SearchFormFallback />}>
            <SearchForm />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}
