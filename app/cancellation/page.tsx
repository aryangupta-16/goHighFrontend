export default function CancellationPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Cancellation & Refund Policy
            </h1>
            <p className="text-lg text-white/90">
              Transparent policies for peace of mind
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-[900px] px-5 py-16">
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#E5E7EB]">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">
              Cancellation Policy
            </h2>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-3">
                By Travellers
              </h3>
              <p className="text-[#6B7280] mb-4">
                Cancellation charges vary based on the time of cancellation
                before the trek start date:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-4 bg-[#F7F8F5] rounded-xl">
                  <span className="font-bold text-[#2F6F4E] text-lg">
                    15+ days
                  </span>
                  <span className="text-[#6B7280]">→</span>
                  <span className="text-[#1C1E1A]">
                    10-20% cancellation fee (80-90% refund)
                  </span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#F7F8F5] rounded-xl">
                  <span className="font-bold text-[#B45309] text-lg">
                    7-14 days
                  </span>
                  <span className="text-[#6B7280]">→</span>
                  <span className="text-[#1C1E1A]">
                    30-50% cancellation fee (50-70% refund)
                  </span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#F7F8F5] rounded-xl">
                  <span className="font-bold text-[#DC2626] text-lg">
                    &lt;7 days
                  </span>
                  <span className="text-[#6B7280]">→</span>
                  <span className="text-[#1C1E1A]">
                    No refund or minimal refund
                  </span>
                </div>
              </div>
              <p className="text-sm text-[#6B7280] mt-4 italic">
                * Exact percentages may vary by operator. Check your booking
                details for specific terms.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-3">
                By Operator or gokredo
              </h3>
              <p className="text-[#6B7280] mb-3">
                If a trek is cancelled by the operator or gokredo due to:
              </p>
              <ul className="list-disc list-inside text-[#6B7280] space-y-2 mb-3">
                <li>Extreme weather conditions</li>
                <li>Natural disasters or emergencies</li>
                <li>Insufficient participants</li>
                <li>Government restrictions</li>
              </ul>
              <p className="text-[#1C1E1A] font-medium">
                You will receive a <strong>100% refund</strong> or the option to
                reschedule to another date at no extra cost.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6 mt-12">
              Refund Process
            </h2>
            <div className="space-y-4 text-[#6B7280]">
              <div>
                <h4 className="font-bold text-[#1C1E1A] mb-2">
                  1. Request Cancellation
                </h4>
                <p>
                  Login to your account, go to 'My Bookings', and submit a
                  cancellation request. You'll receive a confirmation email
                  immediately.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-[#1C1E1A] mb-2">
                  2. Review & Approval
                </h4>
                <p>
                  Your request will be reviewed within 24-48 hours. You'll be
                  notified of the refund amount as per the cancellation terms.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-[#1C1E1A] mb-2">
                  3. Refund Processing
                </h4>
                <p>
                  Once approved, refunds are initiated within 5-7 business days.
                  The amount will be credited to your original payment method
                  within 7-10 business days depending on your bank.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6 mt-12">
              Special Circumstances
            </h2>
            <div className="space-y-4 text-[#6B7280]">
              <div>
                <h4 className="font-bold text-[#1C1E1A] mb-2">
                  Medical Emergencies
                </h4>
                <p>
                  If you need to cancel due to a medical emergency, please
                  submit medical documentation. We'll work with operators to
                  provide the maximum possible refund or rescheduling options.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-[#1C1E1A] mb-2">
                  Rescheduling vs Cancellation
                </h4>
                <p>
                  If you'd like to postpone rather than cancel, contact the
                  operator directly (at least 7 days before departure). Many
                  operators allow one-time rescheduling with minimal fees.
                </p>
              </div>
            </div>

            <div className="mt-12 p-6 bg-[#F7F8F5] rounded-xl border-l-4 border-[#2F6F4E]">
              <p className="text-[#1C1E1A] font-medium mb-2">
                Need help with a cancellation?
              </p>
              <p className="text-[#6B7280] text-sm">
                Contact our support team at{' '}
                <a
                  href="mailto:support@gokredo.com"
                  className="text-[#2F6F4E] underline"
                >
                  support@gokredo.com
                </a>{' '}
                or call us at{' '}
                <a
                  href="tel:+911234567890"
                  className="text-[#2F6F4E] underline"
                >
                  +91 1234 567 890
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
