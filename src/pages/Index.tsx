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
import { BuildingProjectsSection } from "@/components/home/BuildingProjectsSection";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <Layout>
      <Helmet>
        <title>Commercial EPC New Forest | Conversions and new builds | Solent EPC</title>
        <meta name="description" content="Commercial EPCs for shops, offices, conversions and new builds across the New Forest. From £235 plus VAT, with fire risk assessments for building projects." />
        <link rel="canonical" href="https://solentepc.co.uk/" />
      </Helmet>
      <HeroSection />
      <WhoWeHelpSection />
      <WhatIsEPCSection />
      <BuildingProjectsSection />
      <HowItWorksSection />
      <PricingSection />
      <WhyChooseUsSection />
      <AboutSection />
      <AreasSection />
      <FAQSection />
      <ContactSection />
    </Layout>
  );
};

export default Index;
