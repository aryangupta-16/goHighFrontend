'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function OperatorDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/operators" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Operators</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold">Operator Details</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 text-center"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 bg-[#2F6F4E]/10 rounded-full mb-6">
            <svg className="w-12 h-12 text-[#2F6F4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-3">
            Operator Detail Page
          </h2>
          
          <p className="text-gray-600 mb-2">
            Operator ID: <span className="font-semibold text-[#2F6F4E]">{params.id}</span>
          </p>
          
          <div className="inline-block bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 mb-6">
            <p className="text-sm text-yellow-800">
              🚧 This page is under development and will be implemented soon
            </p>
          </div>

          <div className="text-left max-w-2xl mx-auto bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="font-semibold text-[#1C1E1A] mb-3">Coming Soon:</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#2F6F4E] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Complete operator profile with detailed information</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#2F6F4E] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Gallery of treks and experiences offered</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#2F6F4E] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Customer reviews and ratings</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#2F6F4E] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Safety certifications and credentials</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#2F6F4E] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Contact information and inquiry form</span>
              </li>
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-[#2F6F4E] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Available treks with dates and pricing</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/operators">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-[#2F6F4E] text-white rounded-lg font-semibold hover:bg-[#265940] transition-colors shadow-lg"
              >
                Back to Operators
              </motion.button>
            </Link>
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-white text-[#2F6F4E] border-2 border-[#2F6F4E] rounded-lg font-semibold hover:bg-[#2F6F4E]/5 transition-colors"
              >
                Go to Home
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
