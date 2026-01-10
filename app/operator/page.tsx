import OperatorHeroSection from "../components/operators/OperatorHeroSection";
import OperatorBenefits from "../components/operators/OperatorBenefits";
import OperatorStats from "../components/operators/OperatorStats";
import HowItWorks from "../components/operators/HowItWorks";
import OperatorTestimonials from "../components/operators/OperatorTestimonials";
import OperatorCTA from "../components/operators/OperatorCTA";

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
