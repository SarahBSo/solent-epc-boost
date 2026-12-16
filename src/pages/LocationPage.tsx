import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Check, Clock, FileCheck, Flame, MapPin, type LucideIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { contact } from "@/lib/contact";

interface LocationData {
  name: string;
  region: string;
  intro: string;
  whyChoose: [string, string, string, string];
  areasCovered: string[];
}

const locationData: Record<string, LocationData> = {
  lymington: {
    name: "Lymington",
    region: "New Forest",
    intro: "We carry out commercial EPCs in Lymington for sales, lettings, changes of use and completed building work, from our local base in the town. If you're letting, the rating must currently be E or better.",
    whyChoose: [
      "Priced on floor area and use",
      "Generally lodged and emailed in 48 hours",
      "One team for both assessments",
      "Our local base is in Lymington",
    ],
    areasCovered: ["Lymington Town Centre", "Pennington", "Buckland", "Woodside", "Boldre", "Everton", "Lower Pennington"],
  },
  "new-milton": {
    name: "New Milton",
    region: "New Forest",
    intro: "Our Lymington team provides commercial EPCs in New Milton for buildings being sold, let, converted or newly completed. For lettings, the current minimum rating is E unless an exemption is registered.",
    whyChoose: [
      "Know the cost before we book",
      "Usually with you within 48 hours",
      "Ask for both services together",
      "Visits from our Lymington team",
    ],
    areasCovered: ["New Milton", "Barton-on-Sea", "Ashley", "Walkford", "Bashley", "Wootton"],
  },
  christchurch: {
    name: "Christchurch",
    region: "Dorset",
    intro: "Solent EPC covers Christchurch with commercial assessments for sales, new lettings, changes of use and finished projects. We travel from Lymington, and rented premises currently need an EPC rating of E or better.",
    whyChoose: [
      "A clear price before the visit",
      "Generally emailed within 48 hours",
      "Fire safety support for your project",
      "Covering Christchurch from Lymington",
    ],
    areasCovered: ["Christchurch Town", "Highcliffe", "Mudeford", "Burton", "Somerford", "Stanpit"],
  },
  highcliffe: {
    name: "Highcliffe",
    region: "Dorset",
    intro: "From our base in Lymington, we assess commercial buildings in Highcliffe for sale, letting, conversion and completed building work. If the building is being let, it currently needs a rating of at least E.",
    whyChoose: [
      "Your quote agreed before booking",
      "Certificates generally within 48 hours",
      "EPC and fire assessment together",
      "Local assessors based in Lymington",
    ],
    areasCovered: ["Highcliffe Village", "Walkford", "Nea Meadows", "Hoburne"],
  },
  bournemouth: {
    name: "Bournemouth",
    region: "Dorset",
    intro: "We provide commercial EPCs across Bournemouth for property sales, new tenants, changes of use and new builds. Our assessors travel from Lymington, and the current minimum rating for letting is E.",
    whyChoose: [
      "A price based on size and use",
      "Generally lodged within 48 hours",
      "One contact for EPC and fire safety",
      "Assessments carried out from Lymington",
    ],
    areasCovered: ["Southbourne", "Boscombe", "Westbourne", "Charminster", "Pokesdown", "Winton", "Kinson"],
  },
  brockenhurst: {
    name: "Brockenhurst",
    region: "New Forest",
    intro: "Commercial property owners in Brockenhurst can book an EPC for a sale, letting, change of use or completed project with our Lymington team. Buildings being let currently need an EPC rating of E or better.",
    whyChoose: [
      "Fixed cost before we arrange the visit",
      "Your certificate generally in 48 hours",
      "Help with EPC and fire requirements",
      "Our team travels from Lymington",
    ],
    areasCovered: ["Brockenhurst Village", "Balmer Lawn", "Rhinefield", "Forest Park"],
  },
  sway: {
    name: "Sway",
    region: "New Forest",
    intro: "Our commercial EPC service in Sway covers sales, lettings, conversions and newly finished building work. We come from Lymington, and any building being let must currently achieve at least an E rating.",
    whyChoose: [
      "Quote confirmed before the assessment",
      "Certificate generally issued in 48 hours",
      "Fire risk assessments available too",
      "A Lymington team covering Sway",
    ],
    areasCovered: ["Sway Village", "Tiptoe", "Wootton", "Mount Pleasant"],
  },
  lyndhurst: {
    name: "Lyndhurst",
    region: "New Forest",
    intro: "We visit Lyndhurst from Lymington to carry out commercial EPCs for sales, new lettings, changes of use and completed developments. The current minimum EPC rating for a commercial letting is E.",
    whyChoose: [
      "Price agreed before we visit",
      "Generally on the register in 48 hours",
      "One firm for both assessments",
      "Based nearby in Lymington",
    ],
    areasCovered: ["Lyndhurst Village", "Bank", "Emery Down", "Swan Green"],
  },
  totton: {
    name: "Totton",
    region: "Hampshire",
    intro: "Book a commercial EPC in Totton for a property sale, new tenant, conversion or finished building project with Solent EPC. Our team is based in Lymington, and rented commercial premises currently need an E rating or higher.",
    whyChoose: [
      "Fixed pricing before booking",
      "Generally delivered within 48 hours",
      "Add fire safety to your quote",
      "Covering Totton from Lymington",
    ],
    areasCovered: ["Totton Town", "Calmore", "Testwood", "Eling", "Rushington"],
  },
  hythe: {
    name: "Hythe",
    region: "Hampshire",
    intro: "Solent EPC carries out commercial assessments in Hythe for buildings being sold, let, converted or brought into use after building work. We are based in Lymington, and the current minimum rating for letting is E.",
    whyChoose: [
      "Know your price before the visit",
      "Your certificate, generally in 48 hours",
      "Fire assessment with the same team",
      "Visits arranged from Lymington",
    ],
    areasCovered: ["Hythe Village", "Dibden", "Dibden Purlieu", "Marchwood", "Holbury"],
  },
  ringwood: {
    name: "Ringwood",
    region: "Hampshire",
    intro: "Our Lymington-based team provides commercial EPCs in Ringwood for sales, lettings, changes of use and completed building work. If you are letting the premises, the EPC rating must currently be E or better.",
    whyChoose: [
      "A set price for your building",
      "Register lodgement generally in 48 hours",
      "EPC and fire safety in one quote",
      "Our base is in Lymington",
    ],
    areasCovered: ["Ringwood Town", "Poulner", "Hightown", "Ashley Heath", "St Leonards"],
  },
  "milford-on-sea": {
    name: "Milford-on-Sea",
    region: "New Forest",
    intro: "We offer commercial EPCs in Milford-on-Sea for sales, new lettings, conversions and completed new builds, with visits from our Lymington team. Commercial premises being let currently need a rating of at least E.",
    whyChoose: [
      "Priced before we confirm the visit",
      "Emailed to you, generally in 48 hours",
      "Both assessments from one firm",
      "Our assessors come from Lymington",
    ],
    areasCovered: ["Milford-on-Sea Village", "Keyhaven", "Everton", "Hordle"],
  },
  eastleigh: {
    name: "Eastleigh",
    region: "Hampshire",
    intro: "From shops and offices to units and mixed-use buildings, we carry out commercial EPCs in Eastleigh for sales, lettings and building projects. We travel from Lymington, and the current minimum EPC rating for renting is E.",
    whyChoose: [
      "Your cost agreed before booking",
      "Certificates generally ready in 48 hours",
      "Fire risk assessment available with the EPC",
      "Assessments from our Lymington base",
    ],
    areasCovered: ["Eastleigh Town", "Chandlers Ford", "Bishopstoke", "Fair Oak", "Velmore"],
  },
  romsey: {
    name: "Romsey",
    region: "Hampshire",
    intro: "Solent EPC provides commercial EPC assessments in Romsey for property sales, new tenants, changes of use and completed work. Our assessors are based in Lymington, and commercial lettings currently require an EPC rating of E or better.",
    whyChoose: [
      "A confirmed price before the visit",
      "Generally issued within 48 hours",
      "One quote for EPC and fire safety",
      "Romsey visits from Lymington",
    ],
    areasCovered: ["Romsey Town", "North Baddesley", "Ampfield", "Braishfield", "Nursling"],
  },
  southampton: {
    name: "Southampton",
    region: "Hampshire",
    intro: "We carry out commercial EPCs across Southampton for sales, lettings, conversions and new builds, as part of our coverage from Lymington. If you are renting out the building, its rating must currently be E or better.",
    whyChoose: [
      "A fixed quote for the whole building",
      "On the register, generally within 48 hours",
      "Fire safety covered by the same firm",
      "Southampton covered from Lymington",
    ],
    areasCovered: ["Southampton City", "Shirley", "Bitterne", "Woolston", "Portswood", "Bassett", "Swaythling"],
  },
  poole: {
    name: "Poole",
    region: "Dorset",
    intro: "Our commercial EPC service in Poole covers buildings for sale, new lettings, changes of use and completed developments. The assessment is carried out by our Lymington team, and the current minimum rating for a commercial let is E.",
    whyChoose: [
      "Price confirmed before the assessment",
      "Certificates generally sent in 48 hours",
      "Ask us about both assessments",
      "Poole assessments from Lymington",
    ],
    areasCovered: ["Poole Town", "Canford Cliffs", "Parkstone", "Branksome", "Sandbanks", "Lilliput"],
  },
  ferndown: {
    name: "Ferndown",
    region: "Dorset",
    intro: "We assess commercial buildings in Ferndown for sales, lettings, conversions and completed building projects. Based in Lymington, we provide the EPC you need, with rented premises currently requiring a rating of at least E.",
    whyChoose: [
      "Fixed quote before we book the visit",
      "Your EPC generally within 48 hours",
      "Fire risk assessment from the same team",
      "Our team is based in Lymington",
    ],
    areasCovered: ["Ferndown Town", "West Moors", "Longham", "Hampreston", "Trickett's Cross"],
  },
  wimborne: {
    name: "Wimborne",
    region: "Dorset",
    intro: "Solent EPC visits Wimborne for commercial EPCs needed for a sale, letting, change of use or finished new build. Our team is based in Lymington, and the current minimum EPC rating for commercial lettings is E.",
    whyChoose: [
      "Agree the price before we attend",
      "Generally registered within 48 hours",
      "One contact for the EPC and fire safety",
      "Covering Wimborne from Lymington",
    ],
    areasCovered: ["Wimborne Minster", "Colehill", "Merley", "Canford Magna", "Pamphill"],
  },
};

const whatWeCheck = [
  "Building fabric and insulation",
  "Heating, cooling and ventilation",
  "Hot water",
  "Lighting and lighting controls",
  "Glazing",
  "How each area of the building is used",
];

const whyChooseItems: { icon: LucideIcon; title: string }[] = [
  { icon: FileCheck, title: "Fixed quote first" },
  { icon: Clock, title: "Certificates within 48 hours" },
  { icon: Flame, title: "Fire risk assessors too" },
  { icon: MapPin, title: "Based in Lymington" },
];

const h2 = "text-2xl sm:text-3xl font-heading font-bold text-accent mb-4";

const LocationPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = slug ? locationData[slug] : null;

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.propsys.uk/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (!location) {
    return (
      <Layout>
        <Helmet>
          <title>Area not found | Solent EPC</title>
        </Helmet>
        <div className="section-padding container-section text-center">
          <h1 className="text-3xl font-heading font-bold text-accent mb-4">Area not found</h1>
          <p className="text-muted-foreground mb-8">We couldn't find information for this area.</p>
          <Button asChild variant="hero">
            <Link to="/areas">View all areas</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const faqs = [
    {
      question: `How much is a commercial EPC in ${location.name}?`,
      answer: "From £235 plus VAT, depending on floor area and use. We give you a fixed quote before we book.",
    },
    {
      question: "How quickly will I get the certificate?",
      answer: "Generally within 48 hours of the visit, lodged on the government register and emailed to you.",
    },
    {
      question: "Do I need a fire risk assessment as well?",
      answer: "If the premises are used for work, open to the public or have shared areas, yes. We can quote for both together.",
    },
  ];

  return (
    <Layout>
      <Helmet>
        <title>{`Commercial EPC ${location.name} | Solent EPC`}</title>
        <meta
          name="description"
          content={`Commercial EPCs in ${location.name} from £235 plus VAT. For sale, letting, change of use and new builds. Fire risk assessments available too.`}
        />
        <link rel="canonical" href={`https://solentepc.co.uk/epc/${slug}`} />
      </Helmet>

      <section className="section-padding bg-card">
        <div className="container-section">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-primary mb-4">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">{location.region}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-accent mb-4">
              Commercial EPCs in {location.name}
            </h1>
            <p className="text-xl font-medium text-foreground mb-2">
              For shops, offices, units, mixed-use buildings and conversions in {location.name}.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              From £235 plus VAT, with certificates generally within 48 hours.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="xl">
                <a href="#book">Get a quote</a>
              </Button>
              <Button asChild variant="hero-outline" size="xl">
                <a href={contact.phoneHref}>Call {contact.phoneDisplay}</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="max-w-3xl">
            <p className="text-lg text-foreground leading-relaxed mb-4">{location.intro}</p>
            <p className="text-foreground">
              Read about our <Link to="/commercial-epc" className="text-primary font-bold underline underline-offset-4">commercial EPC assessments</Link>, or <Link to="/contact" className="text-primary font-bold underline underline-offset-4">ask for a fixed quote</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card">
        <div className="container-section">
          <div className="max-w-4xl mx-auto rounded-xl border-l-4 border-fire bg-muted p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-12 h-12 rounded-lg bg-fire flex items-center justify-center flex-shrink-0">
              <Flame className="w-6 h-6 text-fire-foreground" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-accent mb-2">
                Building work in {location.name}?
              </h2>
              <p className="text-foreground">
                Converting, refitting or changing the use of a building in {location.name}? We're fire risk assessors too, so we can help with fire safety before the work starts and have your fire risk assessment ready for opening.
              </p>
            </div>
            <Button asChild variant="fire" size="lg" className="flex-shrink-0">
              <Link to="/conversions-and-refurbs">EPCs and fire safety for building projects</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-section">
          <h2 className={`${h2} mb-8`}>Why use Solent EPC in {location.name}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseItems.map((item, index) => (
              <div key={item.title} className="bg-muted rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow">
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading font-semibold text-accent mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{location.whyChoose[index]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="max-w-3xl">
            <h2 className={`${h2} mb-6`}>What a commercial EPC looks at</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {whatWeCheck.map((item) => (
                <div key={item} className="flex items-center gap-3 bg-card rounded-lg p-4 shadow-sm">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-section">
          <div className="max-w-3xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h2 className="text-xl font-heading font-bold text-accent mb-2">Your commercial EPC certificate</h2>
                <p className="text-foreground">
                  Commercial EPCs in {location.name} are generally lodged on the government register and emailed to you within 48 hours of the visit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="container-section">
          <h2 className={`${h2} mb-6`}>Areas we cover in {location.name}</h2>
          <div className="flex flex-wrap gap-3">
            {location.areasCovered.map((area) => (
              <span
                key={area}
                className="bg-card rounded-lg px-4 py-2 text-sm font-medium text-foreground shadow-sm border border-border"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {slug === "lymington" && (
        <section className="section-padding bg-card">
          <div className="container-section">
            <div className="max-w-3xl bg-mint rounded-xl p-6 md:p-8">
              <h2 className={h2}>Residential EPCs in Lymington</h2>
              <p className="text-foreground mb-4">
                Selling or letting a home in Lymington? We do residential EPCs here, from £85.
              </p>
              <Link to="/residential-epc-lymington" className="text-primary font-bold underline underline-offset-4">
                See residential EPCs in Lymington
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section-padding bg-muted">
        <div className="container-section">
          <div className="max-w-3xl mx-auto">
            <h2 className={`${h2} mb-8 text-center`}>Commercial EPC questions in {location.name}</h2>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section id="book" className="section-padding bg-primary">
        <div className="container-section">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-primary-foreground mb-4 text-center">
              Get a commercial EPC quote in {location.name}
            </h2>
            <p className="text-primary-foreground/80 text-center mb-8">
              Tell us about the building and what you need. We'll come back with a fixed quote, usually the same working day.
            </p>
            <div className="bg-muted rounded-xl shadow-card overflow-hidden">
              <iframe
                src="https://www.propsys.uk/widget/form/c2pJWs3JiNu2v1o1S7b6"
                style={{ width: "100%", height: "930px", border: "none", borderRadius: "3px" }}
                id="inline-c2pJWs3JiNu2v1o1S7b6"
                data-layout='{"id":"INLINE"}'
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="SCEPC 01 Website Contact Us"
                data-height="930"
                data-layout-iframe-id="inline-c2pJWs3JiNu2v1o1S7b6"
                data-form-id="c2pJWs3JiNu2v1o1S7b6"
                title="SCEPC 01 Website Contact Us"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container-section text-center">
          <h2 className="text-xl font-heading font-bold text-accent mb-4">Other areas we cover</h2>
          <p className="text-muted-foreground mb-6">
            See our commercial EPC coverage across the New Forest and nearby towns in Hampshire and Dorset.
          </p>
          <Button asChild variant="outline">
            <Link to="/areas">View all areas</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default LocationPage;
