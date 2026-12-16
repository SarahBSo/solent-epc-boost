import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ContactSection } from "@/components/home/ContactSection";
import { FireSafetyBlock } from "@/components/FireSafetyBlock";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faqs } from "@/components/home/FAQSection";
import commercialImage from "@/assets/assessor-commercial-inspection.webp";

const whenNeeded = [
  "When you sell the building or a unit in it",
  "When you let it, including a new tenant on an existing unit",
  "When a new building is finished",
  "When building work changes how the building is used or how it's split into units",
  "Buildings over 500 square metres that the public visit often must display their EPC where people can see it",
  "Sale and letting adverts must show the EPC rating",
];

const whatWeNeed = [
  "The address and how the building is used",
  "Floor plans, if you have them",
  "Access to every area, including plant rooms and roof spaces",
  "Details of heating, cooling and lighting, if you know them",
];

const h2 = "text-2xl sm:text-3xl font-heading font-bold text-accent mb-4";

const CommercialEPC = () => {
  return (
    <Layout>
      <Helmet>
        <title>Commercial EPC assessor, New Forest and Hampshire | Solent EPC</title>
        <meta
          name="description"
          content="Commercial EPCs for sale, letting, change of use and new builds. Lodged on the register, generally within 48 hours. From £235 plus VAT."
        />
        <link rel="canonical" href="https://solentepc.co.uk/commercial-epc" />
      </Helmet>

      <section className="section-padding bg-card">
        <div className="container-section grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-accent mb-6">
              Commercial EPCs in the New Forest and nearby towns
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              A commercial EPC (non-domestic EPC) rates how energy efficient a building is, from A to G. You need one to sell or let commercial premises, and when building work is finished.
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
        <div className="container-section grid md:grid-cols-2 gap-10">
          <div>
            <h2 className={h2}>How we work</h2>
            <p className="text-foreground">
              You get a fixed price before we book, a visit at a time that suits you and your tenants, and your certificate generally within 48 hours. If you need a fire risk assessment as well, we can do both together.
            </p>
          </div>
          <div>
            <h2 className={h2}>Buildings we assess</h2>
            <p className="text-foreground">
              Shops, offices, cafés and restaurants, pubs, industrial and storage units, workshops, surgeries and clinics, mixed-use buildings (such as a shop with a flat above), new builds and conversions.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-section grid md:grid-cols-2 gap-10">
          <div>
            <h2 className={h2}>When you need a commercial EPC</h2>
            <ul className="list-disc pl-5 space-y-2 text-foreground">
              {whenNeeded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={h2}>Letting rules for commercial property (MEES)</h2>
            <div className="space-y-4 text-foreground">
              <p>
                Commercial lets currently need an EPC rating of E or better unless an exemption is registered. Since April 2023 this has applied to existing leases as well as new ones.
              </p>
              <p>
                In June 2026 the Government said it plans to raise the minimum to B from 2031 for privately rented commercial buildings over 1,000 square metres, where it's cost-effective. Buildings of 1,000 square metres or less stay at E for now.
              </p>
              <p>
                If your rating is close to the line, we'll tell you after the assessment, before you spend money on works.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-section grid md:grid-cols-2 gap-10">
          <div className="border-l-4 border-secondary pl-6">
            <h2 className={h2}>Display energy certificates (DECs)</h2>
            <p className="text-foreground">
              Some public buildings need a display energy certificate. Tell us about the building and we will confirm what it needs.
            </p>
          </div>
          <div>
            <h2 className={h2}>What we'll need from you</h2>
            <ul className="list-disc pl-5 space-y-2 text-foreground">
              {whatWeNeed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-section">
          <div className="max-w-3xl mx-auto">
            <h2 className={`${h2} text-center mb-8`}>Commercial EPC questions</h2>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <FireSafetyBlock tone="grey" />
      <ContactSection />
    </Layout>
  );
};

export default CommercialEPC;
