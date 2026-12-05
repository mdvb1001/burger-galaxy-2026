"use client";

import { useRouter } from "next/navigation";
import { LeftArrowIcon } from "./icons";

export function BackButton() {
  const router = useRouter();

  function goBack() {
    // Landing directly on a page leaves no in-app history to go back to.
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  return (
    <button
      type="button"
      onClick={goBack}
      className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium hover:bg-muted"
    >
      <LeftArrowIcon className="size-4" />
      Go back
    </button>
  );
}
