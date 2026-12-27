import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { AREAS, getArea } from "@/data/areas";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return pageMetadata({
    title: area.title,
    description: area.summary,
    path: `/areas/${area.slug}`,
  });
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
          { name: area.name, path: `/areas/${area.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(area.faqs)} />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.2fr_0.8fr]">
        <article>
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/areas", label: "Areas" },
              { label: area.name },
            ]}
          />
          <h1 className="mt-4 font-serif text-4xl text-navy">{area.title}</h1>
          <p className="mt-4 text-lg text-muted">{area.summary}</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Local housing stock</h2>
          <p className="mt-3 text-muted">{area.housing}</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Ground and geology</h2>
          <p className="mt-3 text-muted">{area.ground}</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Methods that may be considered</h2>
          <p className="mt-3 text-muted">{area.methods}</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Nearby places</h2>
          <p className="mt-3 text-muted">{area.nearby.join(", ")}.</p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Local questions</h2>
          <div className="mt-4">
            <FaqList faqs={area.faqs} />
          </div>
        </article>
        <aside>
          <QuoteForm sourcePath={`/areas/${area.slug}`} defaultLocation={area.name} />
        </aside>
      </div>
      <CtaBand />
    </>
  );
}
