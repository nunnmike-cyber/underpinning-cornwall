import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES } from "@/data/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Underpinning services in Cornwall",
  description:
    "Mass concrete, mini-piled, resin injection, beam and base underpinning, and subsidence repair for Cornwall properties.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Services" }]} />
        <h1 className="mt-4 font-serif text-4xl text-navy">Underpinning services</h1>
        <p className="mt-3 max-w-3xl text-muted">
          Each method is explained in plain English, with typical uses, constraints and UK guide
          costs. The method for a Cornwall property is chosen after diagnosis.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="rounded-xl border border-line bg-card p-5 hover:border-copper"
            >
              <h2 className="font-serif text-2xl text-navy">{service.name}</h2>
              <p className="mt-2 text-sm text-muted">{service.summary}</p>
            </Link>
          ))}
        </div>
      </div>
      <CtaBand />
    </>
  );
}
