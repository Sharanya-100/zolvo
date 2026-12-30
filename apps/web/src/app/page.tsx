import ZolvoLoader from "@/components/marketing/ZolvoLoader";
import Navbar from "@/components/marketing/Navbar";
import HeroSection from "@/components/marketing/HeroSection";
import SuiteSection from "@/components/marketing/SuiteSection";
import PayrollBentoSection from "@/components/marketing/PayrollBentoSection";
import ComplianceSection from "@/components/marketing/ComplianceSection";
import HowItWorksSection from "@/components/marketing/HowItWorksSection";
import ComparisonSection from "@/components/marketing/ComparisonSection";
import PricingSection from "@/components/marketing/PricingSection";
import FaqSection from "@/components/marketing/FaqSection";
import Footer from "@/components/marketing/Footer";
import ElasticDivider from "@/components/annnimate/ElasticDivider";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <ZolvoLoader />
      <Navbar />
      <main>
        <HeroSection />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ElasticDivider />
        </div>
        <SuiteSection />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ElasticDivider />
        </div>
        <PayrollBentoSection />
        <ComplianceSection />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ElasticDivider />
        </div>
        <HowItWorksSection />
        <ComparisonSection />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
