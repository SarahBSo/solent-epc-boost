import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { FAQSection } from "@/components/home/FAQSection";
import { ContactSection } from "@/components/home/ContactSection";
import { Helmet } from "react-helmet-async";

const pricingTiers = [
  {
    title: "Commercial EPC",
    price: "From £235 plus VAT",
    features: [
      "Priced on floor area and use",
      "Fixed quote before we book",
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
    title: "Display energy certificate",
    price: "Quote on request",
    features: [],
  },
  {
    title: "Residential EPC, Lymington only",
    price: "From £85 including VAT",
    features: ["Depending on the number of bedrooms"],
  },
];

const Pricing = () => {
  return (
    <Layout>
      <Helmet>
        <title>Commercial EPC prices from £235 | Solent EPC</title>
        <meta name="description" content="Commercial EPCs from £235 plus VAT, priced on floor area and use. EPC and fire risk assessment packages for building projects. Residential EPCs in Lymington from £85." />
        <link rel="canonical" href="https://solentepc.co.uk/pricing" />
      </Helmet>

      {/* Hero */}
      <section className="section-padding bg-card">
        <div className="container-section text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-accent mb-6">
            Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Every commercial job gets a fixed quote before we book.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto items-stretch">
            {pricingTiers.map((tier) => (
              <div
                key={tier.title}
                className={`rounded-xl p-6 flex flex-col bg-card text-card-foreground shadow-card ${
                  tier.highlighted ? "ring-4 ring-secondary" : ""
                }`}
              >
                <h2 className="font-heading font-semibold text-xl mb-2">{tier.title}</h2>
                <p className="text-2xl font-heading font-bold mb-6">{tier.price}</p>
                <ul className="space-y-3 mb-6 flex-grow">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="w-5 h-5 flex-shrink-0 text-secondary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant={tier.highlighted ? "secondary" : "outline"}
                  className="w-full mt-auto"
                  size="lg"
                >
                  <Link to="/contact">Get a quote</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
      <ContactSection />
    </Layout>
  );
};

export default Pricing;
