import OperatorHeroSection from "../components/operator/OperatorHeroSection";
import OperatorBenefits from "../components/operator/OperatorBenefits";
import OperatorStats from "../components/operator/OperatorStats";
import HowItWorks from "../components/operator/HowItWorks";
import OperatorTestimonials from "../components/operator/OperatorTestimonials";
import OperatorCTA from "../components/operator/OperatorCTA";

export default function OperatorsPage() {
  return (
    <main className="min-h-screen">
      <OperatorHeroSection />
      <OperatorBenefits />
      <OperatorStats />
      <HowItWorks />
      <OperatorTestimonials />
      <OperatorCTA />
    </main>
  );
}
