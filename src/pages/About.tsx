import { Layout } from "@/components/layout/Layout";
import { ContactSection } from "@/components/home/ContactSection";
import { accreditations } from "@/components/FireSafetyBlock";
import { contact } from "@/lib/contact";
import { Helmet } from "react-helmet-async";
import storyImage from "@/assets/assessor-arriving-property.webp";

const About = () => {
  return (
    <Layout>
      <Helmet>
        <title>About Solent EPC | A Solent Check service in Lymington</title>
        <meta name="description" content="Solent EPC is part of Solent Check, a fire safety company in Lymington. Commercial EPCs across the New Forest, with fire risk assessments for building projects." />
        <link rel="canonical" href="https://solentepc.co.uk/about" />
      </Helmet>

      <section className="section-padding bg-card">
        <div className="container-section">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-2 order-2 lg:order-1">
              <div className="rounded-xl overflow-hidden shadow-card-hover aspect-[3/4] max-w-md mx-auto lg:sticky lg:top-24">
                <img
                  src={storyImage}
                  alt="Rick from Solent EPC arriving at a building in the New Forest for an assessment"
                  className="w-full h-full object-cover"
                  decoding="async"
                  width="1200"
                  height="1600"
                />
              </div>
            </div>
            <div className="lg:col-span-3 order-1 lg:order-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-accent mb-6">
                About Solent EPC
              </h1>
              <div className="space-y-4 text-foreground">
                <p className="text-lg">
                  Solent EPC is part of Solent Check, a fire safety company in Lymington run by Rick and Sarah Blaney.
                </p>
                <p>
                  We started Solent Check after years of looking after fire safety for our own property: HMOs, conversions, commercial units and buy-to-lets. We've owned and managed property since 2015, so we read a building the way an owner does.
                </p>
                <p>
                  We do commercial EPCs across the New Forest and the nearby towns, and you have one contact from quote to certificate. Rick also carries out residential EPCs in Lymington and is a registered fire risk assessor.
                </p>
                <p>
                  What we care about: turning up when we say we will, explaining things plainly, and getting your paperwork back to you without chasing.
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 mt-8">
                {accreditations.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 bg-muted rounded-full px-3 py-1 text-xs text-accent"
                  >
                    <span className="w-2 h-2 rounded-full bg-fire" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-6">
                <a
                  href={contact.solentCheckUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent font-bold underline underline-offset-4 hover:no-underline"
                >
                  Our fire safety work: solentcheck.co.uk
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </Layout>
  );
};

export default About;
