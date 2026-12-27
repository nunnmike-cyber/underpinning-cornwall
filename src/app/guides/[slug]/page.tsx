import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES, getGuide } from "@/data/guides";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guides/${guide.slug}`,
  });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const allFaqs = [
    ...guide.faqs,
    ...guide.sections.flatMap((section) => section.faqs ?? []),
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(allFaqs)} />
      <article className="mx-auto max-w-4xl px-4 py-10">
        <Breadcrumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/guides", label: "Guides" },
            { label: guide.title },
          ]}
        />
        <h1 className="mt-4 font-serif text-4xl text-navy">{guide.title}</h1>
        <p className="mt-4 text-lg text-muted">{guide.intro}</p>
        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-serif text-2xl text-navy">{section.heading}</h2>
            <div className="prose-site mt-3 text-muted">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {section.table ? (
              <div className="mt-4 overflow-x-auto">
                <table className="min-w-full border border-line text-left text-sm">
                  <caption className="bg-stone px-4 py-2 text-left font-semibold text-navy">
                    {section.table.caption}
                  </caption>
                  <thead className="bg-navy text-white">
                    <tr>
                      {section.table.headers.map((header) => (
                        <th key={header} className="px-4 py-3">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join("-")} className="border-t border-line bg-card">
                        {row.map((cell) => (
                          <td key={cell} className="px-4 py-3 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {section.faqs ? (
              <div className="mt-4">
                <FaqList faqs={section.faqs} />
              </div>
            ) : null}
          </section>
        ))}
        <section className="mt-10">
          <h2 className="font-serif text-2xl text-navy">Quick answers</h2>
          <div className="mt-4">
            <FaqList faqs={guide.faqs} />
          </div>
        </section>
      </article>
      <CtaBand />
    </>
  );
}
