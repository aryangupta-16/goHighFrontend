"use client";

import { useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const FAQ_DATA = [
  {
    category: "Booking & Payments",
    questions: [
      {
        q: "How do I book a trek?",
        a: "Browse treks, select your preferred dates, and click 'Book Now'. You'll be guided through the booking process with instant confirmation.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit/debit cards, UPI, net banking, and digital wallets for secure payment processing.",
      },
      {
        q: "When do I need to pay?",
        a: "Full payment is required at the time of booking to confirm your slot. Some operators may offer installment options for high-value bookings.",
      },
    ],
  },
  {
    category: "Cancellation & Refunds",
    questions: [
      {
        q: "What is your cancellation policy?",
        a: "Cancellation policies vary by operator. Generally, cancellations made 15+ days before departure receive 80-90% refund. Check specific trek details for exact terms.",
      },
      {
        q: "How long does it take to process refunds?",
        a: "Refunds are processed within 7-10 business days after cancellation approval, depending on your payment method and bank.",
      },
      {
        q: "Can I reschedule my trek?",
        a: "Yes, rescheduling is possible subject to availability and operator policies. Contact support at least 7 days before your trek date.",
      },
    ],
  },
  {
    category: "Safety & Preparation",
    questions: [
      {
        q: "Are all operators verified?",
        a: "Yes, all operators on GoHigh undergo strict verification including valid permits, insurance, and safety protocol reviews.",
      },
      {
        q: "What fitness level do I need?",
        a: "Each trek has a difficulty rating (Easy/Moderate/Difficult). Check the trek details for specific fitness requirements and preparation tips.",
      },
      {
        q: "What should I bring on a trek?",
        a: "Your operator will provide a detailed packing list. Generally include: proper trekking shoes, warm clothing, rain gear, water bottle, first-aid kit, and personal medications.",
      },
    ],
  },
  {
    category: "During the Trek",
    questions: [
      {
        q: "What happens if weather is bad?",
        a: "Safety is paramount. Operators monitor weather continuously and may adjust routes or reschedule if conditions are unsafe. No penalty for weather-related changes.",
      },
      {
        q: "Is food included?",
        a: "Most treks include meals as specified in the itinerary. Check your booking details for what's included and inform operators of dietary restrictions in advance.",
      },
      {
        q: "What if I need to leave the trek early?",
        a: "Inform your trek leader immediately. Emergency evacuation support is available 24/7. Note that partial refunds for early departure are typically not provided.",
      },
    ],
  },
  {
    category: "For Trek Operators",
    questions: [
      {
        q: "How do I list my treks on GoHigh?",
        a: "Click 'Become an Operator' to start the registration process. You'll need valid permits, insurance documents, and business verification.",
      },
      {
        q: "What are the fees?",
        a: "GoHigh charges a small commission per booking. No listing fees or hidden costs. Contact us for detailed pricing information.",
      },
      {
        q: "How do I receive payments?",
        a: "Payments are processed after trek completion. Funds are transferred to your registered bank account within 5-7 business days.",
      },
    ],
  },
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#2F6F4E] to-[#1D4A33] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-white/90">
              Find answers to common questions about booking, safety, and more
            </p>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="mx-auto max-w-[900px] px-5 py-16">
        {FAQ_DATA.map((category, catIndex) => (
          <div key={catIndex} className="mb-12">
            <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">
              {category.category}
            </h2>
            <div className="space-y-4">
              {category.questions.map((faq, qIndex) => {
                const faqId = `${catIndex}-${qIndex}`;
                const isOpen = openIndex === faqId;

                return (
                  <div
                    key={qIndex}
                    className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFAQ(faqId)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#F7F8F5] transition-colors"
                    >
                      <span className="font-semibold text-[#1C1E1A] pr-4">
                        {faq.q}
                      </span>
                      <KeyboardArrowDownIcon
                        className={`text-[#6B7280] flex-shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-4 text-[#6B7280] border-t border-[#E5E7EB] pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Still have questions */}
        <div className="bg-white rounded-2xl p-8 border border-[#E5E7EB] text-center mt-12">
          <h3 className="text-xl font-bold text-[#1C1E1A] mb-2">
            Still have questions?
          </h3>
          <p className="text-[#6B7280] mb-6">
            Our support team is here to help you 24/7
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#2F6F4E] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#265940] transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
