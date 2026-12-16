import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingOptions = [
  {
    title: "Commercial EPC",
    price: "From £235 plus VAT",
    features: [
      "Priced on floor area and use",
      "Lodged on the government register",
      "Valid for 10 years",
    ],
    highlighted: true,
  },
  {
    title: "EPC and fire risk assessment",
    price: "Quote on request",
    features: [
      "For conversions, refurbs, fit-outs and new lettings",
      "One contact for both",
    ],
  },
  {
    title: "Residential EPC, Lymington only",
    price: "From £85 including VAT",
    features: [],
  },
];

export function PricingSection() {
  return (
    <section className="section-padding gradient-navy text-accent-foreground">
      <div className="container-section">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent-foreground mb-4">
            Pricing
          </h2>
          <p className="text-accent-foreground/80 text-lg max-w-2xl mx-auto">
            Every commercial job gets a fixed quote before we book.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {pricingOptions.map((option, index) => (
            <div
              key={option.title}
              className={`rounded-xl p-6 flex flex-col animate-fade-in-up ${
                option.highlighted
                  ? "bg-card text-card-foreground ring-4 ring-secondary"
                  : "bg-card text-card-foreground"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="font-heading font-semibold text-xl mb-2">
                {option.title}
              </h3>
              <p className="text-2xl font-heading font-bold mb-6">
                {option.price}
              </p>
              <ul className="space-y-3 mb-6 flex-grow">
                {option.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check className="w-5 h-5 flex-shrink-0 text-secondary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={option.highlighted ? "secondary" : "outline"}
                className="w-full mt-auto"
                size="lg"
              >
                <Link to="/contact">Get a quote</Link>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/pricing"
            className="text-accent-foreground font-bold underline underline-offset-4 hover:no-underline"
          >
            See full pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
