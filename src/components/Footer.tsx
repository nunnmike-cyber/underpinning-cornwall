import Link from "next/link";
import { AREAS } from "@/data/areas";
import { SERVICES } from "@/data/services";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";

export function Footer({ phone }: { phone: string | null }) {
  return (
    <footer className="mt-auto bg-navy text-stone">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="font-serif text-lg text-white">{SITE_NAME}</p>
          <p className="mt-3 text-sm text-stone/80">
            Enquiry service for underpinning and subsidence repairs across Cornwall. Guide prices
            are UK ranges, not quotes. No street address or company number is published on this
            site.
          </p>
          <p className="mt-3 text-sm">
            <a className="text-amber" href={`mailto:${SITE_EMAIL}`}>
              {SITE_EMAIL}
            </a>
          </p>
          {phone ? (
            <p className="mt-2 text-sm">
              <a className="text-amber" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                {phone}
              </a>
            </p>
          ) : (
            <p className="mt-2 text-sm text-stone/80">You can also use the quote form.</p>
          )}
        </div>
        <div>
          <p className="font-semibold text-white">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="hover:text-white">
                  {service.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Areas</p>
          <ul className="mt-3 space-y-2 text-sm">
            {AREAS.map((area) => (
              <li key={area.slug}>
                <Link href={`/areas/${area.slug}`} className="hover:text-white">
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Homeowners</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/guides/underpinning-cost-cornwall">Underpinning costs</Link>
            </li>
            <li>
              <Link href="/guides/signs-of-subsidence">Signs of subsidence</Link>
            </li>
            <li>
              <Link href="/guides/building-regulations-party-wall-act">
                Building Regulations and Party Wall
              </Link>
            </li>
            <li>
              <Link href="/get-a-quote">Request a quote</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-stone/70">
        © 2026 {SITE_NAME}. Information is general guidance for Cornwall homeowners.
      </div>
    </footer>
  );
}
