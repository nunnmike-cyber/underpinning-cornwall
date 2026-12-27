"use client";

import { FormEvent, useState } from "react";
import { trackGenerateLead } from "@/lib/analytics";

const PROPERTY_TYPES = [
  "Terraced house",
  "Semi-detached house",
  "Detached house",
  "Cottage",
  "Flat or maisonette",
  "Commercial or mixed use",
  "Other",
];

const SERVICES = [
  "Not sure — possible subsidence",
  "Mass concrete underpinning",
  "Mini-piled underpinning",
  "Resin injection",
  "Beam and base underpinning",
  "Subsidence repair",
  "Other foundation issue",
];

type QuoteFormProps = {
  defaultService?: string;
  defaultLocation?: string;
  sourcePath: string;
};

export function QuoteForm({ defaultService, defaultLocation, sourcePath }: QuoteFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          location: data.get("location"),
          propertyType: data.get("propertyType"),
          service: data.get("service"),
          description: data.get("description"),
          consent: data.get("consent") === "on",
          companyWebsite: data.get("companyWebsite"),
          sourcePath,
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        setMessage(payload.message ?? "Please check the form and try again.");
        return;
      }
      trackGenerateLead({
        form_location: sourcePath,
        service_type: String(data.get("service") ?? ""),
        property_type: String(data.get("propertyType") ?? ""),
      });
      setStatus("success");
      setMessage(
        payload.message ??
          "Thank you. Your enquiry has been received. We aim to reply within two working days with next steps for a site assessment.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage("The enquiry could not be sent. Please try again in a few minutes.");
    }
  }

  if (status === "success") {
    return (
      <div className="self-start rounded-xl border border-line bg-card p-6" role="status">
        <h2 className="font-serif text-2xl text-navy">Enquiry received</h2>
        <p className="mt-3 text-muted">{message}</p>
        <p className="mt-3 text-sm text-muted">
          Next steps: we review the property details, confirm whether a site assessment can be
          arranged, and explain what a written quote would need. Guide prices on this site are not
          quotes.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="self-start rounded-xl border border-line bg-card p-5 shadow-sm" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        <Field
          label="Postcode or town in Cornwall"
          name="location"
          autoComplete="postal-code"
          defaultValue={defaultLocation}
          required
        />
        <label className="block text-sm font-medium text-navy">
          Property type
          <select
            name="propertyType"
            required
            className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2"
            defaultValue=""
          >
            <option value="" disabled>
              Select property type
            </option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          Service or issue
          <select
            name="service"
            required
            className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2"
            defaultValue={defaultService ?? ""}
          >
            <option value="" disabled>
              Select service or issue
            </option>
            {SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-4 block text-sm font-medium text-navy">
        Brief description
        <textarea
          name="description"
          required
          minLength={10}
          rows={4}
          className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2"
          placeholder="Cracks, sticking doors, insurance claim, mining search, or other details"
        />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="mt-4 flex items-start gap-2 text-sm text-muted">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          I agree that my details may be used to respond to this enquiry, as described in the{" "}
          <a href="/privacy" className="underline">
            privacy notice
          </a>
          .
        </span>
      </label>
      {status === "error" ? (
        <p className="mt-3 text-sm text-copper" role="alert">
          {message}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 w-full rounded-md bg-copper px-4 py-3 font-semibold text-white hover:bg-copper-dark disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Request a free site assessment"}
      </button>
      <p className="mt-3 text-xs text-muted">
        We use your details only to respond to this enquiry. UK guide prices are not quotes.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <label className="block text-sm font-medium text-navy">
      {label}
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        defaultValue={defaultValue}
        className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2"
      />
    </label>
  );
}
