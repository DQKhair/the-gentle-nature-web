import type { Faq } from "../products";
import { Accordion } from "./Accordion";
import { SectionHeading } from "./SectionHeading";

/** Questions customers often ask about one product. Renders nothing when the product has none. */
export function ProductFaq({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  const items = faqs.map(({ question, answer }, index) => ({
    id: `faq-${index}`,
    title: question,
    content: <p>{answer}</p>,
  }));
  return (
    <section
      aria-labelledby="product-faq"
      className="mx-auto max-w-3xl px-5 py-10"
    >
      <SectionHeading id="product-faq" title="Câu hỏi thường gặp" />
      <div className="mt-8">
        <Accordion items={items} />
      </div>
    </section>
  );
}
