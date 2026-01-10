'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface TrekHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function TrekHero({ searchQuery, onSearchChange }: TrekHeroProps) {
  return (
    <div className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/assets/hero_background.jpg"
        alt="Trek Hero Background"
        fill
        className="object-cover"
        priority
        quality={100}
        sizes="100vw"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 max-w-7xl mx-auto">
        {/* Title & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Discover Your Next Trek
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Explore incredible trekking adventures across the Indian Himalayas
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-3xl"
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <svg
                className="w-6 h-6 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by trek name, location, or difficulty..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-16 pr-6 py-5 rounded-2xl text-lg bg-white/95 backdrop-blur-sm border-2 border-transparent focus:border-[#2F6F4E] focus:outline-none shadow-2xl transition-all placeholder:text-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute inset-y-0 right-0 pr-6 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Quick Filters (Optional) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-3 mt-4 justify-center"
          >
            <button className="px-4 py-2 bg-white/90 hover:bg-white text-gray-700 rounded-full text-sm font-medium transition-all shadow-lg">
              🏔️ High Altitude
            </button>
            <button className="px-4 py-2 bg-white/90 hover:bg-white text-gray-700 rounded-full text-sm font-medium transition-all shadow-lg">
              🌸 Spring Treks
            </button>
            <button className="px-4 py-2 bg-white/90 hover:bg-white text-gray-700 rounded-full text-sm font-medium transition-all shadow-lg">
              ⭐ Popular
            </button>
            <button className="px-4 py-2 bg-white/90 hover:bg-white text-gray-700 rounded-full text-sm font-medium transition-all shadow-lg">
              👥 Beginner Friendly
            </button>
          </motion.div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4"
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6">
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2F6F4E]">15+</div>
                <div className="text-sm text-gray-600 mt-1">Epic Treks</div>
              </div>
              <div className="text-center border-x border-gray-200">
                <div className="text-3xl font-bold text-[#2F6F4E]">8</div>
                <div className="text-sm text-gray-600 mt-1">Regions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#2F6F4E]">4.8★</div>
                <div className="text-sm text-gray-600 mt-1">Avg Rating</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
