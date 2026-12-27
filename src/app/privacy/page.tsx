import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description:
    "How Underpinning Cornwall uses enquiry details submitted through the quote form, including GDPR rights and retention.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Privacy" }]} />
        <h1 className="mt-4 font-serif text-4xl text-navy">Privacy notice</h1>
        <div className="prose-site mt-6 text-muted">
          <p>
            This notice explains how enquiry details sent through underpinningcornwall.co.uk are
            used. The site is an enquiry service for underpinning and subsidence repairs in
            Cornwall. No street address or company registration number is published here.
          </p>
          <h2 className="mt-8 font-serif text-2xl text-navy">What we collect</h2>
          <p>
            The quote form asks for your name, email, optional phone number, postcode or town,
            property type, service or issue, and a short description. We also record the page you
            sent the form from and the time of the enquiry.
          </p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Why we use it</h2>
          <p>
            We use the details to respond to your enquiry, arrange an assessment if appropriate,
            and keep a record of the request. The lawful basis is your consent, given by the
            checkbox on the form, and our legitimate interest in answering genuine enquiries.
          </p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Where it is stored</h2>
          <p>
            Enquiries are emailed to the business through Web3Forms so they can be answered. A
            copy may also be stored in the website database. If a forwarding webhook is configured
            later, the same enquiry may also be sent to that destination so it can be actioned.
            We do not sell enquiry data.
          </p>
          <h2 className="mt-8 font-serif text-2xl text-navy">How long we keep it</h2>
          <p>
            Enquiry records are kept for up to 24 months, unless a longer period is needed to
            deal with the work you asked about or a legal obligation.
          </p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Your rights</h2>
          <p>
            Under UK GDPR you can ask for access, correction or deletion of your personal data,
            and you can withdraw consent. Contact us at{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="underline">
              {SITE_EMAIL}
            </a>{" "}
            or by submitting a new enquiry marked as a privacy request, quoting the email address
            you used. You can also complain to the Information Commissioner’s Office.
          </p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Google Analytics</h2>
          <p>
            This website uses Google Analytics 4 to measure aggregate traffic, such as which pages
            are visited and whether a quote enquiry is submitted. Analytics events include only
            non-personal context, for example the page the form was sent from, the service or
            issue selected, and the property type. Name, email, phone number, postcode or town,
            and the enquiry message are not sent to Google Analytics.
          </p>
          <h2 className="mt-8 font-serif text-2xl text-navy">Cookies</h2>
          <p>
            Google Analytics 4 may set cookies to distinguish visits and measure site usage in
            aggregate. This website does not set advertising cookies. Essential technical
            operation of the site does not rely on those analytics cookies.
          </p>
        </div>
      </article>
    </>
  );
}
