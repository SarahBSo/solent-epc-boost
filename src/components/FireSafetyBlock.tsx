import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/contact";
import { cn } from "@/lib/utils";

export const accreditations = [
  "NFRAR registered fire risk assessor",
  "IFSM Associate",
  "FireQual fire door inspector",
];

interface FireSafetyBlockProps {
  tone?: "grey" | "mint";
}

// The only place orange is used: fire risk assessments and Solent Check.
export function FireSafetyBlock({ tone = "mint" }: FireSafetyBlockProps) {
  return (
    <section className="py-12 md:py-16 bg-card">
      <div className="container-section">
        <div
          className={cn(
            "max-w-4xl mx-auto rounded-xl border-l-4 border-fire p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6",
            tone === "mint" ? "bg-mint" : "bg-muted",
          )}
        >
          <div className="w-12 h-12 rounded-lg bg-fire flex items-center justify-center flex-shrink-0">
            <Flame className="w-6 h-6 text-fire-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-accent mb-2">
              Need a fire risk assessment?
            </h2>
            <p className="text-foreground mb-4">Solent Check is our fire safety side.</p>
            <ul className="flex flex-wrap gap-2">
              {accreditations.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 bg-card rounded-full px-3 py-1 text-xs text-accent"
                >
                  <span className="w-2 h-2 rounded-full bg-fire" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Button asChild variant="fire" size="lg" className="flex-shrink-0">
            <a href={contact.solentCheckUrl} target="_blank" rel="noopener noreferrer">
              Visit Solent Check
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
