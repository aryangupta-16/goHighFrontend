"use client";

import { motion } from "framer-motion";
import { PersonAdd, List, BarChart, Rocket } from "@mui/icons-material";

const steps = [
  {
    icon: PersonAdd,
    number: "01",
    title: "Register & Verify",
    description:
      "Sign up and complete your operator profile. Upload required documents for quick verification.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: List,
    number: "02",
    title: "List Your Treks",
    description:
      "Add your trek offerings with details, pricing, and itineraries. Make them discoverable to thousands.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart,
    number: "03",
    title: "Manage Bookings",
    description:
      "Track reservations, communicate with customers, and manage your schedule from one dashboard.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Grow Your Business",
    description:
      "Leverage analytics, customer reviews, and our marketing support to scale your operations.",
    gradient: "from-green-500 to-emerald-500",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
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
              HOW IT WORKS
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-[#1C1E1A] mb-4"
          >
            Get Started in 4 Simple Steps
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            From registration to your first booking, we make it easy to get
            started
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line (hidden on last item and mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent" />
              )}

              <div className="relative bg-[#F7F8F5] rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                {/* Number Badge */}
                <div
                  className={`absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${step.gradient} mb-6`}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-[#1C1E1A] mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
