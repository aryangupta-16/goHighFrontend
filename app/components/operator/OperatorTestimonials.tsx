"use client";

import { motion } from "framer-motion";
import { Star, Place, EmojiEvents, FormatQuote } from "@mui/icons-material";

const testimonials = [
  {
    id: "1",
    operatorName: "Indiahikes",
    operatorLocation: "Pan-India",
    rating: 4.9,
    yearsExperience: 12,
    testimonial:
      "GoHigh has transformed how we reach adventure enthusiasts. The platform is intuitive, and the support team genuinely cares about our success. Our bookings increased by 40% in just 3 months!",
    founder: "Arjun Majumdar",
    role: "Founder",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "2",
    operatorName: "Trek The Himalayas",
    operatorLocation: "Uttarakhand & HP",
    rating: 4.8,
    yearsExperience: 10,
    testimonial:
      "Finally, a platform that understands trek operators! The booking management system saves us hours every week, and we love how it helps us maintain our quality standards.",
    founder: "Sandeep Garg",
    role: "Co-founder",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: "3",
    operatorName: "Bikat Adventures",
    operatorLocation: "Sikkim",
    rating: 4.9,
    yearsExperience: 8,
    testimonial:
      "As a smaller operator, getting visibility was always a challenge. GoHigh leveled the playing field for us. We now compete with larger companies and our bookings have tripled!",
    founder: "Tashi Sherpa",
    role: "Director",
    gradient: "from-green-500 to-emerald-500",
  },
];

export default function OperatorTestimonials() {
  return (
    <section className="py-20 bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-[#2F6F4E]/10 rounded-full px-4 py-2 mb-4"
          >
            <span className="text-[#2F6F4E] font-semibold text-sm">
              SUCCESS STORIES
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-[#1C1E1A] mb-4"
          >
            Trusted by Leading Operators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            See how trek operators across India are growing their businesses
            with GoHigh
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
            >
              {/* Header with Gradient */}
              <div
                className={`h-32 bg-gradient-to-br ${testimonial.gradient} relative`}
              >
                <div className="absolute inset-0 bg-black/20" />
                <FormatQuote className="absolute top-6 right-6 w-12 h-12 text-white/30" />
              </div>

              {/* Content */}
              <div className="p-8 -mt-8 relative">
                {/* Operator Badge */}
                <div className="bg-white rounded-xl shadow-md p-4 mb-6">
                  <h3 className="text-xl font-bold text-[#1C1E1A] mb-1">
                    {testimonial.operatorName}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <Place className="w-4 h-4" />
                    <span>{testimonial.operatorLocation}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-[#1C1E1A]">
                        {testimonial.rating}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <EmojiEvents className="w-4 h-4" />
                      <span>{testimonial.yearsExperience} years</span>
                    </div>
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.testimonial}&rdquo;
                </p>

                {/* Author */}
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-[#1C1E1A]">
                    {testimonial.founder}
                  </p>
                  <p className="text-sm text-gray-600">
                    {testimonial.role}, {testimonial.operatorName}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Trust Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-md">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 border-2 border-white"
                />
              ))}
            </div>
            <span className="text-gray-700 font-medium ml-2">
              Join{" "}
              <span className="text-[#2F6F4E] font-bold">
                150+ verified operators
              </span>{" "}
              growing with us
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
