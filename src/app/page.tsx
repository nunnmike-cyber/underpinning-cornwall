import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { IconCheck, IconCrack, IconFoundation, IconMap } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { AREAS } from "@/data/areas";
import { HOME_FAQS } from "@/data/faqs";
import { SERVICES } from "@/data/services";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Underpinning Cornwall | Subsidence and Foundation Repair",
  description:
    "Specialist underpinning and subsidence repairs across Cornwall. Request a free site assessment and written quote for Truro and other Cornish towns.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
      <section className="bg-navy text-stone">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber">
              Cornwall foundation specialists
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-white md:text-5xl">
              Specialist Underpinning &amp; Subsidence Repairs Across Cornwall
            </h1>
            <p className="mt-4 max-w-xl text-lg text-stone/85">
              Request a free site assessment and written quote for cracking, settlement or
              foundation movement. We cover Truro, the mining districts, coastal towns and the
              rest of Cornwall.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {[
                "Diagnosis before a repair method is chosen",
                "UK Building Regulations and Party Wall guidance",
                "Guide prices published as ranges, not fixed quotes",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <IconCheck className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm sourcePath="/" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-serif text-3xl text-navy">Underpinning methods</h2>
        <p className="mt-3 max-w-3xl text-muted">
          The right method depends on the cause of movement, the building and the ground. These
          pages explain the main options used on UK houses.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="rounded-xl border border-line bg-card p-5 hover:border-copper"
            >
              <IconFoundation className="h-10 w-10" />
              <h3 className="mt-3 font-serif text-xl text-navy">{service.name}</h3>
              <p className="mt-2 text-sm text-muted">{service.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-stone-dark/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-serif text-3xl text-navy">Cornwall ground and building factors</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              {
                title: "Historic tin and copper mining",
                text: "Camborne, Redruth and other districts still contain shafts, stopes and made ground. A mining search is often the first check.",
              },
              {
                title: "Valley alluvial clays",
                text: "Truro’s Allen and Kenwyn valleys include clay, silt and a high water table. Soft ground and leaking drains can both cause movement.",
              },
              {
                title: "Coastal sites",
                text: "Penzance, Falmouth, Newquay, St Ives and Bude add exposure, made ground and access constraints to ordinary foundation issues.",
              },
              {
                title: "Granite, killas and cob cottages",
                text: "Older solid-wall and cob buildings often have shallow foundations. Repair sequences must suit the masonry, not just the soil.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-xl border border-line bg-card p-5">
                <IconCrack className="h-10 w-10" />
                <h3 className="mt-3 font-serif text-xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl text-navy">Areas covered</h2>
          <Link href="/areas" className="text-sm font-semibold text-copper">
            All areas
          </Link>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-5">
          {AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/areas/${area.slug}`}
              className="rounded-lg border border-line bg-card px-4 py-3 hover:border-copper"
            >
              <IconMap className="h-8 w-8" />
              <p className="mt-2 font-semibold text-navy">{area.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-serif text-3xl text-navy">Transparent guide pricing</h2>
          <p className="mt-3 max-w-3xl text-muted">
            These are UK guide ranges for planning, not quotes. A written price follows assessment.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border border-line text-left text-sm">
              <caption className="sr-only">UK guide underpinning costs</caption>
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3">Item</th>
                  <th className="px-4 py-3">UK guide range</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-line">
                  <td className="px-4 py-3">Typical residential job</td>
                  <td className="px-4 py-3">£6,000–£21,000, average around £13,500</td>
                </tr>
                <tr className="border-t border-line bg-stone">
                  <td className="px-4 py-3">Unit rate by method</td>
                  <td className="px-4 py-3">£1,500–£2,600 per m²</td>
                </tr>
                <tr className="border-t border-line">
                  <td className="px-4 py-3">Party Wall agreement</td>
                  <td className="px-4 py-3">About £1,500–£2,100 where the Act applies</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm">
            <Link href="/guides/underpinning-cost-cornwall" className="font-semibold text-copper">
              Read the full cost guide
            </Link>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-serif text-3xl text-navy">Frequently asked questions</h2>
        <div className="mt-6">
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
