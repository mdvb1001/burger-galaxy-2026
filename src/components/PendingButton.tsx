"use client";

import type { ComponentProps } from "react";
import { useFormStatus } from "react-dom";

/** Icon submit button that disables itself while its form's action runs. */
export function PendingButton({ children, ...props }: ComponentProps<"button">) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="grid size-9 place-items-center rounded-full bg-muted transition-opacity hover:opacity-80 disabled:opacity-50"
      {...props}
    >
      {children}
    </button>
  );
}
