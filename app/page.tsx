import HeroSection from "./components/home/HeroSection";
import FeaturedTreks from "./components/home/FeaturedTreks";
import FeaturedOperators from "./components/home/FeaturedOperators";
import BrowseAll from "./components/home/BrowseAll";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F8F5]">
      <HeroSection />
      <FeaturedTreks />
      <FeaturedOperators />
      <BrowseAll />
    </main>
  );
}
