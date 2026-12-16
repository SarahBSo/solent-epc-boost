import { MapPin, PoundSterling, Clock, ShieldCheck, Building2, Shield } from "lucide-react";

const benefits = [
  {
    icon: MapPin,
    title: "Based in Lymington",
    description: "We cover the New Forest and the towns around it.",
  },
  {
    icon: PoundSterling,
    title: "Fixed quote first",
    description: "You know the price before we book.",
  },
  {
    icon: Clock,
    title: "Certificates generally within 48 hours",
    description: "Lodged on the register and emailed to you.",
  },
  {
    icon: ShieldCheck,
    title: "Fire risk assessors as well",
    description: "One firm for the EPC and the fire risk assessment.",
  },
  {
    icon: Building2,
    title: "Property owners ourselves",
    description: "We've owned and managed commercial and residential property since 2015.",
  },
  {
    icon: Shield,
    title: "Fully insured",
    description: "Professional indemnity and public liability cover.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-section">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-4">
            Why use Solent EPC
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A local team in Lymington that looks after the EPC and the fire safety.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-accent mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
