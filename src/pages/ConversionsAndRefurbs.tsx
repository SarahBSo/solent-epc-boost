import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { FileCheck, Flame } from "lucide-react";
import { ContactSection } from "@/components/home/ContactSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { contact } from "@/lib/contact";

const projects = [
  "EPCs for change of use, such as offices or shops becoming flats",
  "Conversions with flats above and a shop below",
  "Shop, office and restaurant fit-outs before opening",
  "New builds and first fit-outs",
  "Taking on a unit and changing how it's used",
];

const stages = [
  {
    title: "Before work starts",
    text: "We look at your plans for how the building will be used. We talk through escape routes, fire alarms, emergency lighting and fire doors with you and your builder. It's far cheaper to get these right on the drawings than to change them after the fit-out.",
  },
  {
    title: "During the work",
    text: "A fire risk assessment for the building while work is going on. People still work in it, and the fire risks change as the job goes on.",
  },
  {
    title: "When the work is finished",
    text: "Your EPC, lodged on the register, and your fire risk assessment, ready for the day the building comes into use.",
  },
];

const projectFaqs = [
  {
    question: "Do I need a new EPC after a change of use?",
    answer: "Yes, if the work changes how the building is used or how it's split into units. The new EPC is done once the work is finished.",
  },
  {
    question: "When should I bring in a fire risk assessor on a conversion?",
    answer: "As early as you can, ideally while the drawings can still change. Escape routes, alarms and emergency lighting are cheaper to get right on paper.",
  },
  {
    question: "Do I need a fire risk assessment during refurbishment?",
    answer: "If people work in or use the building while the work goes on, yes. The risks change as the job goes on, so the assessment should keep up.",
  },
  {
    question: "Can you do the EPC and the fire risk assessment on one visit?",
    answer: "Often, yes. Ask for both when you request a quote.",
  },
];

const h2 = "text-2xl sm:text-3xl font-heading font-bold text-accent mb-4";

const ConversionsAndRefurbs = () => {
  return (
    <Layout>
      <Helmet>
        <title>EPC for change of use, conversions and new builds | Solent EPC</title>
        <meta
          name="description"
          content="EPCs and fire risk assessments for conversions, changes of use, refits and new builds in the New Forest. Help before, during and after the work."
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
              Converting a building, refitting a unit or changing its use? You'll usually need a new EPC when the work is finished, and a fire risk assessment before the building is used. We do both, and we can help before the work starts, when changes cost least.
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
              <Link to="/contact">Get a quote</Link>
            </Button>
            <p className="mt-4 text-sm">
              <a
                href={contact.solentCheckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4 hover:no-underline"
              >
                Our fire safety work at Solent Check
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-section">
          <h2 className={h2}>Projects we help with</h2>
          <ul className="list-disc pl-5 space-y-2 text-foreground max-w-3xl">
            {projects.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-section">
          <h2 className={`${h2} mb-8`}>How we help at each stage</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {stages.map((stage, index) => (
              <div key={stage.title} className="bg-card rounded-xl p-6 shadow-card border-t-4 border-fire">
                <div className="w-9 h-9 rounded-full bg-fire text-fire-foreground flex items-center justify-center font-heading font-bold mb-4">
                  {index + 1}
                </div>
                <h3 className="font-heading font-bold text-lg text-accent mb-2">{stage.title}</h3>
                <p className="text-foreground">{stage.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-section grid md:grid-cols-2 gap-10">
          <div>
            <h2 className={h2}>One firm for the EPC and the fire safety</h2>
            <p className="text-foreground">
              One contact, and one visit where we can. The person who looked at your fire safety before the works already knows the building when they come back. Our fire risk assessors are registered with NFRAR.
            </p>
          </div>
          <div>
            <h2 className={h2}>What we don't do</h2>
            <p className="text-foreground">
              We advise on fire safety and carry out fire risk assessments. Fire strategies and building regulations sign-off sit with your architect, fire engineer and building control, and we're happy to work alongside them.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="max-w-3xl mx-auto">
            <h2 className={`${h2} text-center mb-8`}>Building project questions</h2>
            <FaqAccordion items={projectFaqs} />
            <div className="mt-10 text-center">
              <p className="text-foreground mb-6">
                Commercial EPCs from £235 plus VAT. Fire risk assessments are quoted on the building and the job. Ask about booking both together.
              </p>
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">Talk to us about your project</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </Layout>
  );
};

export default ConversionsAndRefurbs;
