'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { featuredOperators } from '@/app/data/operators';
import OperatorCard from './OperatorCard';
import Link from 'next/link';

export default function FeaturedOperators() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#2F6F4E]/10 rounded-full px-4 py-2 mb-4">
            <span className="text-[#2F6F4E] font-semibold text-sm">TRUSTED PARTNERS</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1C1E1A] mb-4">
            Expert Trek Operators
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect with verified operators who bring years of experience and local expertise to your adventure
          </p>
        </motion.div>

        {/* Operators Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredOperators.slice(0, 6).map((operator, index) => (
            <OperatorCard key={operator.id} operator={operator} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <Link href="/operators">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-[#2F6F4E] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
            >
              <span>View All Operators</span>
              <svg 
                className="w-5 h-5 group-hover:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
