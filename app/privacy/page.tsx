export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-white/90">
              How we collect, use, and protect your information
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
                1. Information We Collect
              </h2>
              <p className="text-[#6B7280] mb-3">
                We collect information that you provide directly to us,
                including:
              </p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2">
                <li>
                  Personal information: name, email, phone number, date of birth
                </li>
                <li>
                  Account credentials: username, password (encrypted)
                </li>
                <li>
                  Booking details: trek selections, dates, payment information
                </li>
                <li>
                  Communication data: messages, reviews, feedback
                </li>
                <li>
                  Usage data: browsing history, search queries, preferences
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                2. How We Use Your Information
              </h2>
              <p className="text-[#6B7280] mb-3">
                We use the collected information for:
              </p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2">
                <li>Processing bookings and payments</li>
                <li>Sending booking confirmations and updates</li>
                <li>Providing customer support</li>
                <li>
                  Personalizing your experience and recommendations
                </li>
                <li>
                  Sending promotional emails (with your consent)
                </li>
                <li>
                  Improving our platform and services
                </li>
                <li>
                  Preventing fraud and ensuring security
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                3. Information Sharing
              </h2>
              <p className="text-[#6B7280] mb-3">
                We share your information only in these circumstances:
              </p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2">
                <li>
                  <strong>With Trek Operators:</strong> Your name, contact
                  details, and booking information are shared with operators to
                  facilitate your trek
                </li>
                <li>
                  <strong>With Payment Processors:</strong> Secure payment
                  information is shared with authorized payment gateways
                </li>
                <li>
                  <strong>With Service Providers:</strong> Third-party services
                  that help us operate (analytics, email services, etc.)
                </li>
                <li>
                  <strong>Legal Requirements:</strong> When required by law or
                  to protect our rights
                </li>
              </ul>
              <p className="text-[#6B7280] mt-3">
                We never sell your personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                4. Data Security
              </h2>
              <p className="text-[#6B7280]">
                We implement industry-standard security measures to protect your
                data, including SSL encryption, secure servers, and regular
                security audits. However, no method of transmission over the
                internet is 100% secure. While we strive to protect your
                information, we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                5. Cookies and Tracking
              </h2>
              <p className="text-[#6B7280] mb-3">
                We use cookies and similar technologies to:
              </p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2">
                <li>Remember your preferences and settings</li>
                <li>Understand how you use our platform</li>
                <li>Improve user experience</li>
                <li>Deliver personalized content</li>
              </ul>
              <p className="text-[#6B7280] mt-3">
                You can control cookies through your browser settings, but
                disabling them may affect your experience on GoHigh.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                6. Your Rights
              </h2>
              <p className="text-[#6B7280] mb-3">You have the right to:</p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2">
                <li>Access your personal information</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>
                  Opt-out of marketing communications
                </li>
                <li>Export your data</li>
                <li>Lodge a complaint with regulatory authorities</li>
              </ul>
              <p className="text-[#6B7280] mt-3">
                To exercise these rights, contact us at{" "}
                <a
                  href="mailto:privacy@gohigh.com"
                  className="text-[#2F6F4E] underline"
                >
                  privacy@gohigh.com
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                7. Data Retention
              </h2>
              <p className="text-[#6B7280]">
                We retain your information for as long as necessary to provide
                services, comply with legal obligations, resolve disputes, and
                enforce agreements. After account deletion, some information may
                be retained in backup systems for a limited period.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                8. Children's Privacy
              </h2>
              <p className="text-[#6B7280]">
                GoHigh is not intended for users under 18 years of age. We do
                not knowingly collect information from children. If you believe
                we have collected information from a child, please contact us
                immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                9. International Data Transfers
              </h2>
              <p className="text-[#6B7280]">
                Your information may be transferred to and processed in
                countries other than your own. We ensure appropriate safeguards
                are in place to protect your data in accordance with this
                Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
                10. Changes to Privacy Policy
              </h2>
              <p className="text-[#6B7280]">
                We may update this Privacy Policy periodically. We'll notify you
                of significant changes via email or prominent notice on our
                platform. Continued use after changes constitutes acceptance.
              </p>
            </section>

            <div className="mt-12 p-6 bg-[#F7F8F5] rounded-xl border-l-4 border-[#2F6F4E]">
              <p className="text-[#1C1E1A] font-medium mb-2">
                Questions or Concerns?
              </p>
              <p className="text-[#6B7280] text-sm">
                Contact our Data Protection Officer at{" "}
                <a
                  href="mailto:privacy@gohigh.com"
                  className="text-[#2F6F4E] underline"
                >
                  privacy@gohigh.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
