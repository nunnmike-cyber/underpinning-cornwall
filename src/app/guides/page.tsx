import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/data/guides";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "UK homeowner guides: underpinning, subsidence and Party Wall",
  description:
    "Guides to underpinning costs in Cornwall, signs of subsidence, Building Regulations and the Party Wall etc. Act 1996.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Guides" }]} />
        <h1 className="mt-4 font-serif text-4xl text-navy">Homeowner guides</h1>
        <p className="mt-3 max-w-3xl text-muted">
          Structured guides with tables and short answers for costs, warning signs, Building
          Regulations and Party Wall duties.
        </p>
        <div className="mt-8 grid gap-4">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="rounded-xl border border-line bg-card p-5 hover:border-copper"
            >
              <h2 className="font-serif text-2xl text-navy">{guide.title}</h2>
              <p className="mt-2 text-sm text-muted">{guide.description}</p>
            </Link>
          ))}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
