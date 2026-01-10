"use client";

import { motion } from "framer-motion";
import {
  People,
  Shield,
  CalendarMonth,
  TrendingUp,
  CreditCard,
  Headphones,
} from "@mui/icons-material";

const benefits = [
  {
    icon: People,
    title: "Reach More Trekkers",
    description:
      "Connect with thousands of adventure seekers actively searching for treks. Expand beyond Instagram and offline marketing.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Verified & Trusted",
    description:
      "Get your operator badge and build credibility. Our verification process helps customers trust your services.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: CalendarMonth,
    title: "Easy Booking Management",
    description:
      "Streamline your operations with our intuitive booking system. Manage schedules, capacity, and customer details in one place.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description:
      "Get paid faster with our secure payment gateway. No hidden fees, transparent pricing, and timely payouts.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: TrendingUp,
    title: "Analytics & Insights",
    description:
      "Track your performance with detailed analytics. Understand your customers and optimize your offerings.",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our dedicated support team is always available to help you succeed. Get assistance whenever you need it.",
    gradient: "from-indigo-500 to-purple-500",
  },
];

export default function OperatorBenefits() {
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
              WHY CHOOSE US
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-[#1C1E1A] mb-4"
          >
            Everything You Need to Succeed
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Join a platform built specifically for trek operators. Get the tools
            and support you need to grow your business.
          </motion.p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <benefit.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-[#1C1E1A] mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
