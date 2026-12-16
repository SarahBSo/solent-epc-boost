import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqAccordionProps {
  items: { question: string; answer: ReactNode }[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <Accordion type="single" collapsible className="w-full space-y-3">
      {items.map((faq, index) => (
        <AccordionItem
          key={faq.question}
          value={`item-${index}`}
          className="bg-card rounded-xl px-6 shadow-card border-none"
        >
          <AccordionTrigger className="text-left font-heading font-semibold text-accent hover:text-primary hover:no-underline py-5">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-foreground pb-5">{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
