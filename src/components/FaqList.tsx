import type { Faq } from "@/data/faqs";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-card">
      {faqs.map((faq) => (
        <details key={faq.question} className="group px-5 py-4">
          <summary className="cursor-pointer font-semibold text-navy">{faq.question}</summary>
          <p className="mt-2 text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
