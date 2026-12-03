import { plainText } from "./articles/links";

/** A question and its answer. The answer may contain article links: [label](category:canapes). */
export type FaqItem = [question: string, answer: string];

/** schema.org FAQPage for a page's visible questions (Google and AI assistants read it). */
export const faqSchema = (pageUrl: string, items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${pageUrl}#faq`,
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plainText(a) } })),
});
