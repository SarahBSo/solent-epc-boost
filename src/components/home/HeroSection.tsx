import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, FileCheck, PoundSterling, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/hero-epc-assessor.webp";
import { contact } from "@/lib/contact";

const usps = [
  { icon: Clock, text: "Certificates generally within 48 hours" },
  { icon: FileCheck, text: "Lodged on the government register" },
  { icon: PoundSterling, text: "From £235 plus VAT" },
  { icon: ShieldCheck, text: "Registered fire risk assessors" },
];

export function HeroSection() {
  return (
    <section className="relative bg-card overflow-hidden">
      <div className="container-section py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-accent leading-tight mb-4 animate-fade-in">
              Commercial EPCs and building projects across the New Forest
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              For shops, offices, industrial units, mixed-use buildings, conversions and new builds. We do the commercial EPC, and as fire risk assessors we can look after fire safety on the same job.
            </p>

            {/* USPs */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {usps.map((usp, index) => (
                <div
                  key={usp.text}
                  className="flex items-center gap-2 animate-fade-in"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <usp.icon className="w-4 h-4 text-secondary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{usp.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">Get a quote</Link>
              </Button>
              <Button asChild variant="hero-outline" size="xl">
                <a href={contact.phoneHref}>Call {contact.phoneDisplay}</a>
              </Button>
            </div>

            <div className="mt-4 animate-fade-in" style={{ animationDelay: "0.65s" }}>
              <p className="text-sm text-muted-foreground">
                Selling or letting a home in Lymington?{" "}
                <Link to="/residential-epc-lymington" className="text-primary hover:underline font-medium">
                  See residential EPCs.
                </Link>
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 animate-slide-in-right">
            <div className="relative rounded-xl overflow-hidden shadow-card-hover">
              <img
                src={heroImage}
                alt="Solent EPC assessor on site for a commercial EPC in the New Forest"
                className="w-full h-auto object-cover aspect-[4/3]"
                {...{ fetchpriority: "high" }}
                decoding="async"
                width="1600"
                height="1200"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-muted/50 to-transparent -z-10" />
    </section>
  );
}
