import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ContactSection } from "@/components/home/ContactSection";
import { WhatIsEPCSection } from "@/components/home/WhatIsEPCSection";
import elmhurstLogo from "@/assets/elmhurst-approved-logo.webp";

const ResidentialEPCLymington = () => {
  return (
    <Layout>
      <Helmet>
        <title>Residential EPCs in Lymington | Solent EPC</title>
        <meta
          name="description"
          content="Home EPCs for sellers and landlords in Lymington, from £85. Carried out by an Elmhurst accredited domestic energy assessor."
        />
        <link rel="canonical" href="https://solentepc.co.uk/residential-epc-lymington" />
      </Helmet>

      <section className="section-padding bg-card">
        <div className="container-section">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-accent mb-6">
              Residential EPCs in Lymington
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Home EPCs for sellers and landlords in Lymington, from £85.
            </p>
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">Get a quote</Link>
            </Button>
            <div className="mt-8">
              <img
                src={elmhurstLogo}
                alt="Elmhurst Energy approved energy assessor, Quality Promise accredited member"
                className="h-16 w-auto"
                decoding="async"
                width="140"
                height="64"
              />
            </div>
          </div>
        </div>
      </section>

      <WhatIsEPCSection />
      <ContactSection />
    </Layout>
  );
};

export default ResidentialEPCLymington;
