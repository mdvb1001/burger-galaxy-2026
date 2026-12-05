"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            "!bg-surface !text-foreground !border !border-muted !shadow-lg",
        }}
      />
    </ThemeProvider>
  );
}
