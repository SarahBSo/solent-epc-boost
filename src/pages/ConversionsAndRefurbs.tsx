import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FileCheck, Flame } from "lucide-react";
import { ContactSection } from "@/components/home/ContactSection";
import { contact } from "@/lib/contact";

const ConversionsAndRefurbs = () => {
  return (
    <Layout>
      <Helmet>
        <title>EPCs and fire risk assessments for building projects | Solent EPC</title>
        <meta
          name="description"
          content="EPCs and fire risk assessments for conversions, refurbishments, fit-outs and new lettings across the New Forest. One local team for both."
        />
        <link rel="canonical" href="https://solentepc.co.uk/conversions-and-refurbs" />
      </Helmet>

      <section className="section-padding bg-card">
        <div className="container-section">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-accent mb-6">
              EPCs and fire risk assessments for building projects
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              For conversions, refurbishments, fit-outs and new lettings. One local team for the EPC and the fire risk assessment.
            </p>
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">Get a quote</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-section grid md:grid-cols-2 gap-6 max-w-5xl">
          <div className="bg-card rounded-xl p-6 md:p-8 shadow-card border-t-4 border-secondary">
            <FileCheck className="w-8 h-8 text-secondary mb-4" />
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-accent mb-3">The EPC</h2>
            <p className="text-foreground mb-6">
              An EPC for the finished building, ready for sale, letting or sign-off.
            </p>
            <Button asChild variant="secondary">
              <Link to="/commercial-epc">Commercial EPCs</Link>
            </Button>
          </div>
          <div className="bg-mint rounded-xl p-6 md:p-8 border-t-4 border-fire">
            <div className="w-10 h-10 rounded-lg bg-fire flex items-center justify-center mb-4">
              <Flame className="w-5 h-5 text-fire-foreground" />
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-accent mb-3">
              The fire risk assessment
            </h2>
            <p className="text-foreground mb-6">
              Once a building is in use, a fire risk assessment is a legal duty. Solent Check, our fire safety side, carries these out.
            </p>
            <Button asChild variant="fire">
              <a href={contact.solentCheckUrl} target="_blank" rel="noopener noreferrer">
                Visit Solent Check
              </a>
            </Button>
          </div>
        </div>
      </section>

      <ContactSection />
    </Layout>
  );
};

export default ConversionsAndRefurbs;
