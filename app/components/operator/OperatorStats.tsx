"use client";

import { motion } from "framer-motion";
import { TrendingUp, People, Star, AttachMoney } from "@mui/icons-material";

const stats = [
  {
    icon: People,
    value: "150+",
    label: "Active Operators",
    description: "Growing community of trek organizers",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: TrendingUp,
    value: "50K+",
    label: "Bookings Facilitated",
    description: "Connecting trekkers with operators",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Star,
    value: "4.8/5",
    label: "Average Rating",
    description: "High customer satisfaction",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: AttachMoney,
    value: "₹5Cr+",
    label: "Total Revenue",
    description: "Generated for our partners",
    gradient: "from-purple-500 to-pink-500",
  },
];

export default function OperatorStats() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#2F6F4E] to-[#1a4029] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4"
          >
            <span className="text-yellow-300 font-semibold text-sm">
              OUR IMPACT
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Driving Growth for Trek Operators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-200 max-w-2xl mx-auto"
          >
            Join a thriving ecosystem of trek operators who are scaling their
            businesses with GoHigh
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${stat.gradient} mb-4`}
              >
                <stat.icon className="w-8 h-8 text-white" />
              </div>

              {/* Value */}
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-lg font-semibold text-yellow-300 mb-2">
                {stat.label}
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-white text-lg">
            <span className="font-bold text-yellow-300">
              95% of our operators
            </span>{" "}
            report increased bookings within the first 3 months
          </p>
        </motion.div>
      </div>
    </section>
  );
}
