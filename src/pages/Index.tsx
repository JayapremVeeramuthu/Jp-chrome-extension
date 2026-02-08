import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatIsSection from "@/components/WhatIsSection";
import WhySection from "@/components/WhySection";
import InstallSection from "@/components/InstallSection";
import DefaultTabSection from "@/components/DefaultTabSection";
import CustomizeSection from "@/components/CustomizeSection";
import PrivacySection from "@/components/PrivacySection";
import WhoIsThisFor from "@/components/WhoIsThisFor";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <WhatIsSection />
    <WhySection />
    <InstallSection />
    <DefaultTabSection />
    <CustomizeSection />
    <PrivacySection />
    <WhoIsThisFor />
    <FAQSection />
    <FinalCTA />
    <Footer />
  </div>
);

export default Index;
