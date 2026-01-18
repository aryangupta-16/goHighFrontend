export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Terms & Conditions
            </h1>
            <p className="text-lg text-white/90">
              Please read these terms carefully before using GoHigh
            </p>
            <p className="text-sm text-white/70 mt-4">
              Last updated: January 2026
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-[900px] px-5 py-16">
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#E5E7EB]">
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-[#6B7280]">
                By accessing and using GoHigh, you accept and agree to be bound
                by these Terms and Conditions. If you disagree with any part of
                these terms, you may not access our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                2. Services Provided
              </h2>
              <p className="text-[#6B7280] mb-3">
                GoHigh operates as a platform connecting trekkers with verified
                trek operators. We provide:
              </p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2">
                <li>Trek discovery and comparison tools</li>
                <li>Booking and payment processing services</li>
                <li>Customer support and dispute resolution</li>
                <li>Operator verification and quality monitoring</li>
              </ul>
              <p className="text-[#6B7280] mt-3">
                GoHigh is not a trek operator and does not directly organize or
                conduct treks.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                3. User Responsibilities
              </h2>
              <p className="text-[#6B7280] mb-3">As a user, you agree to:</p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2">
                <li>
                  Provide accurate and complete information during registration
                  and booking
                </li>
                <li>
                  Maintain the confidentiality of your account credentials
                </li>
                <li>
                  Ensure you meet physical and medical requirements for chosen
                  treks
                </li>
                <li>Follow operator guidelines and safety instructions</li>
                <li>
                  Respect fellow trekkers, guides, and local communities
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                4. Bookings & Payments
              </h2>
              <p className="text-[#6B7280]">
                All bookings are subject to availability and operator
                confirmation. Payment must be made in full at the time of
                booking. Prices displayed include all taxes and fees unless
                otherwise stated. GoHigh reserves the right to cancel bookings
                in case of suspected fraud or policy violations.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                5. Cancellations & Refunds
              </h2>
              <p className="text-[#6B7280]">
                Cancellation and refund policies vary by operator. Please refer
                to our{" "}
                <a href="/cancellation" className="text-[#2F6F4E] underline">
                  Cancellation Policy
                </a>{" "}
                page for detailed information. GoHigh will facilitate refunds as
                per the applicable policy but is not liable for operator-imposed
                cancellation fees.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                6. Limitation of Liability
              </h2>
              <p className="text-[#6B7280] mb-3">
                GoHigh acts as an intermediary platform. We are not liable for:
              </p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2">
                <li>Injuries, accidents, or health issues during treks</li>
                <li>
                  Operator's failure to deliver services as described
                </li>
                <li>Weather-related cancellations or changes</li>
                <li>Loss or damage to personal belongings</li>
                <li>Acts of God, natural disasters, or force majeure events</li>
              </ul>
              <p className="text-[#6B7280] mt-3">
                Users are strongly advised to obtain appropriate travel and
                health insurance before embarking on any trek.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                7. Intellectual Property
              </h2>
              <p className="text-[#6B7280]">
                All content on GoHigh, including text, graphics, logos, images,
                and software, is the property of GoHigh or its content suppliers
                and is protected by copyright and intellectual property laws.
                You may not reproduce, distribute, or create derivative works
                without explicit permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                8. Privacy
              </h2>
              <p className="text-[#6B7280]">
                Your use of GoHigh is also governed by our{" "}
                <a href="/privacy" className="text-[#2F6F4E] underline">
                  Privacy Policy
                </a>
                , which describes how we collect, use, and protect your personal
                information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                9. Modifications to Terms
              </h2>
              <p className="text-[#6B7280]">
                GoHigh reserves the right to modify these Terms and Conditions
                at any time. Changes will be effective immediately upon posting.
                Your continued use of the platform after changes constitutes
                acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                10. Governing Law
              </h2>
              <p className="text-[#6B7280]">
                These Terms and Conditions shall be governed by and construed in
                accordance with the laws of India. Any disputes arising from
                these terms shall be subject to the exclusive jurisdiction of
                the courts in Bangalore, Karnataka.
              </p>
            </section>

            <div className="mt-12 p-6 bg-[#F7F8F5] rounded-xl border-l-4 border-[#2F6F4E]">
              <p className="text-[#1C1E1A] font-medium mb-2">
                Questions about our Terms?
              </p>
              <p className="text-[#6B7280] text-sm">
                Contact us at{" "}
                <a
                  href="mailto:legal@gohigh.com"
                  className="text-[#2F6F4E] underline"
                >
                  legal@gohigh.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
