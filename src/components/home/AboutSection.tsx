import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import assessorImage from "@/assets/assessor-property-entry.webp";

export function AboutSection() {
  return (
    <section className="section-padding bg-card">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden shadow-card-hover aspect-[3/4] max-w-md mx-auto lg:mx-0">
              <img
                src={assessorImage}
                alt="Rick from Solent EPC arriving on site for a commercial assessment"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                width="1200"
                height="1600"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-accent mb-6">
              About Solent EPC
            </h2>
            <p className="text-lg text-foreground mb-4">
              Solent EPC is part of Solent Check, a fire safety company in Lymington run by Rick and Sarah Blaney.
            </p>
            <p className="text-foreground mb-8">
              We've owned and managed our own commercial and residential property since 2015, so we read a building the way an owner does. We know what it's like when the EPC, the fire risk assessment and building control all land in the same month.
            </p>
            <Button asChild variant="hero" size="lg">
              <Link to="/about">About us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
