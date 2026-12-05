import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="mb-2 text-3xl font-bold">Lost in space</h1>
      <p className="mb-6">That item isn’t on our menu.</p>
      <Link href="/" className="underline">
        Back to the menu
      </Link>
    </div>
  );
}
