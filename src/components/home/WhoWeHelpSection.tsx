import { Building2, HardHat, Store, Briefcase, DraftingCompass } from "lucide-react";
import commercialImage from "@/assets/assessor-commercial-inspection.webp";
import cylinderImage from "@/assets/assessor-cylinder-inspection.webp";
import timberCladImage from "@/assets/assessor-timber-clad-property.webp";

const featureImages = [
  {
    src: commercialImage,
    alt: "Solent EPC assessor inspecting a commercial industrial unit in Hampshire",
  },
  {
    src: cylinderImage,
    alt: "Solent EPC assessor inspecting a hot water cylinder during an energy assessment",
  },
  {
    src: timberCladImage,
    alt: "Solent EPC assessor arriving at a timber-clad commercial property in the New Forest",
  },
];

const audiences = [
  {
    icon: Building2,
    title: "Commercial landlords",
    description: "EPCs for new lettings and lease renewals, and a clear answer on where your rating sits against the letting rules.",
  },
  {
    icon: HardHat,
    title: "Developers and builders",
    description: "EPCs on completion for new builds, conversions and changes of use, with fire safety advice from the drawing stage.",
  },
  {
    icon: Store,
    title: "Business owners",
    description: "Taking on a unit or refitting one? We do the EPC and look at fire safety for how you plan to use it.",
  },
  {
    icon: Briefcase,
    title: "Commercial agents",
    description: "Quick quotes and clear updates, so a listing isn't held up waiting for the EPC.",
  },
  {
    icon: DraftingCompass,
    title: "Architects and project managers",
    description: "A commercial EPC at completion, and a fire risk assessor you can bring in while the plans can still change.",
  },
];

export function WhoWeHelpSection() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-section">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-4">
            Who we work with
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Commercial owners, developers and the people who advise them.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((audience, index) => (
            <div
              key={audience.title}
              className="group bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <audience.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-accent mb-2">
                {audience.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {audience.description}
              </p>
            </div>
          ))}
        </div>

        {/* Inspection feature images */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureImages.map((image, index) => (
            <div
              key={image.src}
              className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 aspect-[4/5] animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                width="1200"
                height="1500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
