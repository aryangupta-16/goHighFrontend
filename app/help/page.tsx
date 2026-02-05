export default function HelpPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Help Center</h1>
            <p className="text-lg text-white/90">
              Find answers and get support for your trekking journey
            </p>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="mx-auto max-w-[1200px] px-5 py-16">
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <a
            href="/faqs"
            className="bg-white rounded-2xl p-8 border border-[#E5E7EB] hover:border-[#2F6F4E] hover:shadow-lg transition-all group"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4 group-hover:bg-[#2F6F4E] transition-colors">
              <svg
                className="w-8 h-8 text-[#2F6F4E] group-hover:text-white transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#1C1E1A] mb-2">FAQs</h3>
            <p className="text-[#6B7280]">
              Browse frequently asked questions about bookings, cancellations,
              and more
            </p>
          </a>

          <a
            href="/contact"
            className="bg-white rounded-2xl p-8 border border-[#E5E7EB] hover:border-[#2F6F4E] hover:shadow-lg transition-all group"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4 group-hover:bg-[#2F6F4E] transition-colors">
              <svg
                className="w-8 h-8 text-[#2F6F4E] group-hover:text-white transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#1C1E1A] mb-2">
              Contact Support
            </h3>
            <p className="text-[#6B7280]">
              Get in touch with our support team for personalized assistance
            </p>
          </a>

          <a
            href="/safety"
            className="bg-white rounded-2xl p-8 border border-[#E5E7EB] hover:border-[#2F6F4E] hover:shadow-lg transition-all group"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#E6F2EC] rounded-full mb-4 group-hover:bg-[#2F6F4E] transition-colors">
              <svg
                className="w-8 h-8 text-[#2F6F4E] group-hover:text-white transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#1C1E1A] mb-2">
              Safety Guidelines
            </h3>
            <p className="text-[#6B7280]">
              Learn about our safety standards and trekking best practices
            </p>
          </a>
        </div>

        {/* Popular Topics */}
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#E5E7EB]">
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-8">
            Popular Help Topics
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-4">
                Booking & Payments
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/faqs#booking"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → How do I book a trek?
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs#payment"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → What payment methods are accepted?
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs#confirmation"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → How do I get my booking confirmation?
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-4">
                Cancellations & Changes
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/cancellation"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → Cancellation policy
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs#reschedule"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → Can I reschedule my trek?
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs#refund"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → How do refunds work?
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-4">
                Trek Preparation
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/faqs#fitness"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → What fitness level do I need?
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs#packing"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → What should I pack?
                  </a>
                </li>
                <li>
                  <a
                    href="/safety"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → Safety guidelines
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-[#1C1E1A] mb-4">
                Account & Profile
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/faqs#account"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → How do I create an account?
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs#password"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → Reset my password
                  </a>
                </li>
                <li>
                  <a
                    href="/faqs#profile"
                    className="text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    → Update my profile
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-12 bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Still Need Help?</h3>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            Our support team is available 24/7 to assist you with any questions
            or concerns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@gokredo.com"
              className="inline-block bg-white text-[#2F6F4E] px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
            >
              Email Support
            </a>
            <a
              href="tel:+911234567890"
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
