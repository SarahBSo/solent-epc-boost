import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ContactSection } from "@/components/home/ContactSection";
import { FireSafetyBlock } from "@/components/FireSafetyBlock";
import commercialImage from "@/assets/assessor-commercial-inspection.webp";

const CommercialEPC = () => {
  return (
    <Layout>
      <Helmet>
        <title>Commercial EPCs in the New Forest | Solent EPC</title>
        <meta
          name="description"
          content="Commercial EPCs for shops, offices, industrial units and mixed-use buildings across the New Forest and nearby towns. A Solent Check service."
        />
        <link rel="canonical" href="https://solentepc.co.uk/commercial-epc" />
      </Helmet>

      <section className="section-padding bg-card">
        <div className="container-section grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-accent mb-6">
              Commercial EPCs across the New Forest
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Energy performance certificates for shops, offices, industrial units and mixed-use buildings, for a sale, a new letting or finished building work.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">Get a quote</Link>
              </Button>
              <Button asChild variant="hero-outline" size="xl">
                <Link to="/pricing">View pricing</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-card-hover aspect-[4/3]">
            <img
              src={commercialImage}
              alt="Solent EPC assessor inspecting a commercial industrial unit in Hampshire"
              className="w-full h-full object-cover"
              decoding="async"
              width="1200"
              height="900"
            />
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="max-w-3xl border-l-4 border-secondary pl-6">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-accent mb-4">
              Display energy certificates (DECs)
            </h2>
            <p className="text-foreground">
              Some public buildings need a display energy certificate. Tell us about the building and we will confirm what it needs.
            </p>
          </div>
        </div>
      </section>

      <FireSafetyBlock />
      <ContactSection />
    </Layout>
  );
};

export default CommercialEPC;
