import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { WhoWeHelpSection } from "@/components/home/WhoWeHelpSection";
import { WhatIsEPCSection } from "@/components/home/WhatIsEPCSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { AreasSection } from "@/components/home/AreasSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { PricingSection } from "@/components/home/PricingSection";
import { FAQSection } from "@/components/home/FAQSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FireSafetyBlock } from "@/components/FireSafetyBlock";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <Layout>
      <Helmet>
        <title>Solent EPC | Commercial EPCs across the New Forest</title>
        <meta name="description" content="Commercial EPCs across the New Forest and nearby towns, from the fire safety team at Solent Check in Lymington." />
        <link rel="canonical" href="https://solentepc.co.uk/" />
      </Helmet>
      <HeroSection />
      <WhoWeHelpSection />
      <WhatIsEPCSection />
      <WhyChooseUsSection />
      <AreasSection />
      <HowItWorksSection />
      <PricingSection />
      <FAQSection />
      <AboutSection />
      <FireSafetyBlock />
      <ContactSection />
    </Layout>
  );
};

export default Index;
