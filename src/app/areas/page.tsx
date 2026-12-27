import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { AREAS } from "@/data/areas";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Underpinning areas covered in Cornwall",
  description:
    "Local underpinning and subsidence pages for Truro, St Austell, Penzance, Falmouth, Newquay, Bodmin, Camborne and Redruth, St Ives, Liskeard and Bude.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
        ])}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Areas" }]} />
        <h1 className="mt-4 font-serif text-4xl text-navy">Cornwall areas covered</h1>
        <p className="mt-3 max-w-3xl text-muted">
          Each town page covers local housing, ground conditions, methods that may be considered,
          and a quote form. Enquiries from other Cornish towns and villages are also welcome.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/areas/${area.slug}`}
              className="rounded-xl border border-line bg-card p-5 hover:border-copper"
            >
              <h2 className="font-serif text-2xl text-navy">{area.title}</h2>
              <p className="mt-2 text-sm text-muted">{area.summary}</p>
            </Link>
          ))}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
