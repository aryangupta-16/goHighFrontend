export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
            <p className="text-lg text-white/90">
              Stories, tips, and insights from the mountains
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
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-[#1C1E1A] mb-4">
            Coming Soon
          </h2>
          <p className="text-lg text-[#6B7280] mb-8 max-w-md mx-auto">
            We're working on bringing you amazing stories and guides from the
            trekking world. Stay tuned!
          </p>
          <a
            href="/"
            className="inline-block bg-[#2F6F4E] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#265940] transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
