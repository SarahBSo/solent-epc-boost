import { Layout } from "@/components/layout/Layout";
import { ContactSection } from "@/components/home/ContactSection";
import { Helmet } from "react-helmet-async";

const Contact = () => {
  return (
    <Layout>
      <Helmet>
        <title>Get a commercial EPC quote | Solent EPC</title>
        <meta name="description" content="Call, WhatsApp or email us about the building and we'll come back with a fixed quote, usually the same working day. Commercial EPCs and fire risk assessments." />
        <link rel="canonical" href="https://solentepc.co.uk/contact" />
      </Helmet>

      <ContactSection />
    </Layout>
  );
};

export default Contact;
