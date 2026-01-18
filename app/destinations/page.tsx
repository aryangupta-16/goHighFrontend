import Link from "next/link";

export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Trek Destinations
            </h1>
            <p className="text-lg text-white/90">
              Explore trekking destinations across India
            </p>
          </div>
        </div>
      </div>

      {/* Coming Soon */}
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="bg-white rounded-2xl p-12 border border-[#E5E7EB] text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#E6F2EC] rounded-full mb-6">
            <svg
              className="w-10 h-10 text-[#2F6F4E]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-[#1C1E1A] mb-4">
            Coming Soon
          </h2>
          <p className="text-lg text-[#6B7280] mb-8 max-w-md mx-auto">
            We're curating the best trekking destinations across India. Browse
            all treks in the meantime.
          </p>
          <Link
            href="/treks"
            className="inline-block bg-[#2F6F4E] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#265940] transition-colors"
          >
            Browse All Treks
          </Link>
        </div>
      </div>
    </div>
  );
}
