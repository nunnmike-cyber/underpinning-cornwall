import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-serif text-4xl text-navy">Page not found</h1>
      <p className="mt-4 text-muted">
        That page is not on this site. Use the links below to find underpinning information or
        request a quote.
      </p>
      <p className="mt-6 flex gap-4">
        <Link href="/" className="font-semibold text-copper">
          Home
        </Link>
        <Link href="/get-a-quote" className="font-semibold text-copper">
          Get a quote
        </Link>
      </p>
    </div>
  );
}
