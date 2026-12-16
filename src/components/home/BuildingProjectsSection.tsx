import { Link } from "react-router-dom";
import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { accreditations } from "@/components/FireSafetyBlock";

const stages = [
  {
    title: "Before the work starts",
    text: "we look at your plans for how the building will be used and talk through escape routes, fire alarms and emergency lighting, while changes are still cheap to make.",
  },
  {
    title: "During the work",
    text: "a fire risk assessment for the building while it's being refurbished.",
  },
  {
    title: "When you open",
    text: "your EPC and your fire risk assessment, ready for the day the building comes into use.",
  },
];

// Fire risk assessment content, so orange is allowed here.
export function BuildingProjectsSection() {
  return (
    <section className="section-padding bg-card">
      <div className="container-section">
        <div className="max-w-4xl mx-auto rounded-xl border-l-4 border-fire bg-mint p-6 md:p-10">
          <div className="w-12 h-12 rounded-lg bg-fire flex items-center justify-center mb-5">
            <Flame className="w-6 h-6 text-fire-foreground" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-6">
            Building work? You'll need more than an EPC
          </h2>
          <div className="space-y-4 text-foreground">
            <p>
              Conversions, refits and changes of use usually need several sign-offs, and the EPC is one of them.
            </p>
            <p>
              Once commercial premises are in use, the person responsible for them has a legal duty to have a fire risk assessment. Insurers, lenders and building control often ask to see it.
            </p>
            <p>
              We're fire risk assessors as well as an EPC service, so we can help at each stage:
            </p>
            <ul className="space-y-3">
              {stages.map((stage) => (
                <li key={stage.title} className="flex items-start gap-3">
                  <span className="mt-2 w-2 h-2 rounded-full bg-fire flex-shrink-0" aria-hidden="true" />
                  <span>
                    <strong className="text-accent">{stage.title}:</strong> {stage.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className="font-bold text-accent">
              Ask for both together and you'll have one contact for the whole job.
            </p>
          </div>
          <Button asChild variant="fire" size="lg" className="mt-6 h-auto py-3 whitespace-normal text-center">
            <Link to="/conversions-and-refurbs">EPCs and fire safety for building projects</Link>
          </Button>
          <ul className="flex flex-wrap gap-2 mt-6">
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
      </div>
    </section>
  );
}
