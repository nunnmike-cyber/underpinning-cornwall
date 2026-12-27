import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Get a quote for underpinning in Cornwall",
  description:
    "Request a free site assessment and written quote for underpinning or subsidence repair in Cornwall. UK guide prices are not quotes.",
  path: "/get-a-quote",
});

export default function QuotePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Get a quote", path: "/get-a-quote" },
        ])}
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2">
        <div>
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Get a quote" }]} />
          <h1 className="mt-4 font-serif text-4xl text-navy">
            Request a free site assessment and written quote
          </h1>
          <p className="mt-4 text-muted">
            Use this form for underpinning, suspected subsidence or foundation movement anywhere
            in Cornwall. Include the postcode or town, the property type and what you have
            noticed.
          </p>
          <ol className="mt-6 list-decimal space-y-2 pl-5 text-muted">
            <li>We review the enquiry and confirm whether an assessment can be arranged.</li>
            <li>A site visit or further information request follows if the job can proceed.</li>
            <li>A written quote is issued only after the property and likely method are understood.</li>
          </ol>
          <p className="mt-6 text-sm text-muted">
            Guide prices on this website are UK ranges for planning. They are not a quote for your
            property.
          </p>
          <p className="mt-4 text-sm text-muted">
            Prefer email? Write to{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="font-semibold text-copper underline">
              {SITE_EMAIL}
            </a>
            .
          </p>
        </div>
        <QuoteForm sourcePath="/get-a-quote" />
      </div>
    </>
  );
}
