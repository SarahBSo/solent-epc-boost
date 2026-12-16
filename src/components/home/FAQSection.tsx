import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Shared commercial EPC questions, reused on other pages.
export const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: "How much does a commercial EPC cost?",
    answer: "From £235 plus VAT. The price depends on floor area and how the building is used, so we give you a fixed quote before we book.",
  },
  {
    question: "How long does a commercial EPC take?",
    answer: "The visit depends on the size of the building. Most small units take under 2 hours. Certificates are generally issued within 48 hours of the visit.",
  },
  {
    question: "Do I need a new EPC after a change of use or conversion?",
    answer: "If the work changes how the building is used or creates new units, yes. If not, a valid EPC can still be used. Some owners get a new one anyway, because a better rating helps when letting.",
  },
  {
    question: "Do new builds need a commercial EPC?",
    answer: "Yes. A new non-domestic building needs an EPC when it's finished.",
  },
  {
    question: "What's the minimum EPC rating to let a commercial property?",
    answer: "E, for now. The Government plans to raise this to B from 2031 for rented buildings over 1,000 square metres.",
  },
  {
    question: "Do I need a fire risk assessment as well?",
    answer: "If the premises are used for work, open to the public or have shared areas, yes. It's a legal duty for whoever is responsible for the building. We can quote for both together.",
  },
  {
    question: "Which areas do you cover?",
    answer: "The New Forest and the nearby towns in Hampshire and Dorset, from our base in Lymington.",
  },
  {
    question: "Do you do residential EPCs?",
    answer: (
      <>
        In Lymington only.{" "}
        <Link to="/residential-epc-lymington" className="text-primary font-bold hover:underline">
          See residential EPCs.
        </Link>
      </>
    ),
  },
];

export function FAQSection() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-section">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-4">
              Commercial EPC questions
            </h2>
            <p className="text-muted-foreground text-lg">
              The questions we're asked most.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl px-6 shadow-card border-none"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-accent hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
