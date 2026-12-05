"use client";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <div className="py-16 text-center">
      <h1 className="mb-2 text-3xl font-bold">Something went wrong</h1>
      <p className="mb-6">
        We couldn’t load the menu. {error.digest && `(ref ${error.digest})`}
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-full bg-foreground px-6 py-2 font-semibold text-background"
      >
        Try again
      </button>
    </div>
  );
}
