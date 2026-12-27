import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { getService, SERVICES } from "@/data/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.name} in Cornwall`,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: absoluteUrl(`/services/${service.slug}`),
          provider: { "@type": "HomeAndConstructionBusiness", name: SITE_NAME },
          areaServed: { "@type": "AdministrativeArea", name: "Cornwall" },
          serviceType: service.name,
        }}
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.2fr_0.8fr]">
        <article>
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/services", label: "Services" },
              { label: service.name },
            ]}
          />
          <h1 className="mt-4 font-serif text-4xl text-navy">{service.name} in Cornwall</h1>
          <p className="mt-4 text-lg text-muted">{service.description}</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Where it is often considered</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            {service.bestFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2 className="mt-8 font-serif text-2xl text-navy">Practical considerations</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            {service.considerations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h2 className="mt-8 font-serif text-2xl text-navy">Typical process</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted">
            {service.process.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <h2 className="mt-8 font-serif text-2xl text-navy">UK guide cost</h2>
          <p className="mt-3 text-muted">{service.guideCost}</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Questions</h2>
          <div className="mt-4">
            <FaqList faqs={service.faqs} />
          </div>
        </article>
        <aside>
          <QuoteForm
            sourcePath={`/services/${service.slug}`}
            defaultService={
              service.slug === "subsidence-repair"
                ? "Subsidence repair"
                : service.name.replace(" and ground improvement", "")
            }
          />
        </aside>
      </div>
      <CtaBand />
    </>
  );
}
