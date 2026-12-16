import { Building2, PoundSterling, CalendarCheck, FileCheck } from "lucide-react";

const steps = [
  {
    icon: Building2,
    step: "1",
    title: "Tell us about the building",
    description: "The address, how it's used, the rough floor area and why you need the EPC.",
  },
  {
    icon: PoundSterling,
    step: "2",
    title: "We quote",
    description: "A fixed price based on size and use.",
  },
  {
    icon: CalendarCheck,
    step: "3",
    title: "The visit",
    description: "At a time that suits you and your tenants.",
  },
  {
    icon: FileCheck,
    step: "4",
    title: "Your certificate",
    description: "Lodged on the government register and emailed to you, generally within 48 hours of the visit.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-section">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-4">
            How it works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A fixed quote first, then one visit.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div
              key={item.title}
              className="relative text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-border" />
              )}

              <div className="relative">
                <div className="w-24 h-24 mx-auto rounded-full gradient-primary flex items-center justify-center mb-6 shadow-button">
                  <item.icon className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-heading font-bold text-sm left-1/2 ml-8">
                  {item.step}
                </div>
              </div>
              <h3 className="font-heading font-semibold text-xl text-accent mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
