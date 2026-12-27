import Link from "next/link";

export function CtaBand({
  title = "Request a free site assessment and written quote",
  body = "Tell us the town or postcode, the property type and what you have noticed. We will reply with next steps. Guide prices on this site are UK ranges, not quotes.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-navy text-stone">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-serif text-2xl text-white">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-stone/80">{body}</p>
        </div>
        <Link
          href="/get-a-quote"
          className="inline-flex rounded-md bg-copper px-5 py-3 font-semibold text-white hover:bg-copper-dark"
        >
          Get a quote
        </Link>
      </div>
    </section>
  );
}
