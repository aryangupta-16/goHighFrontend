<<<<<<< HEAD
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
=======
import Link from "next/link";
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2F6F4E] rounded-2xl shadow-xl">
            <ElectricBoltRoundedIcon
              sx={{ fontSize: 48 }}
              className="text-white"
            />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-[#1C1E1A]">
            Welcome to GoHigh
          </h1>
          <p className="text-xl text-[#6B7280] max-w-xl mx-auto">
            Your journey to excellence starts here. Experience seamless
            authentication and secure access.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link href="/auth/signup">
            <button className="w-full sm:w-auto px-8 py-4 bg-[#2F6F4E] text-white rounded-xl font-semibold text-lg hover:bg-[#265940] transition-all duration-200 shadow-lg shadow-[#2F6F4E]/20">
              Get Started
            </button>
          </Link>
          <Link href="/auth/login">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-[#1C1E1A] rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-200 shadow-lg border-2 border-gray-100">
              Sign In
            </button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 pt-12">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <LockRoundedIcon className="w-6 h-6 text-[#2F6F4E]" />
            </div>
            <h3 className="font-semibold text-[#1C1E1A] mb-2">Secure</h3>
            <p className="text-sm text-[#6B7280]">
              Enterprise-grade security for your peace of mind
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <ElectricBoltRoundedIcon className="w-6 h-6 text-[#2F6F4E]" />
            </div>
            <h3 className="font-semibold text-[#1C1E1A] mb-2">Fast</h3>
            <p className="text-sm text-[#6B7280]">
              Lightning-fast authentication experience
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="w-12 h-12 bg-[#2F6F4E]/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <CheckCircleRoundedIcon className="w-6 h-6 text-[#2F6F4E]" />
            </div>
            <h3 className="font-semibold text-[#1C1E1A] mb-2">Simple</h3>
            <p className="text-sm text-[#6B7280]">
              Intuitive interface that just works
            </p>
          </div>
        </div>
      </div>
    </div>
>>>>>>> 46b3aee3af7fb553e7a2fd42b065086d50a3065a
  );
}
