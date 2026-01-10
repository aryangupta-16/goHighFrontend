'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { featuredTreks } from '@/app/data/treks';
import { featuredOperators } from '@/app/data/operators';
import { getOperatorsForTrek } from '@/app/data/trek-operators';
import TrekImageGallery from '@/app/components/treks/TrekImageGallery';
import OperatorOfferingCard from '@/app/components/treks/OperatorOfferingCard';

interface TrekDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function TrekDetailPage({ params }: TrekDetailPageProps) {
  const { id } = use(params);
  const trek = featuredTreks.find(t => t.id === id);
  const [expandedOperatorId, setExpandedOperatorId] = useState<string | null>(null);

  if (!trek) {
    notFound();
  }

  const operatorOfferings = getOperatorsForTrek(id);
  const operators = operatorOfferings.map(offering => 
    featuredOperators.find(op => op.id === offering.operatorId)
  ).filter(Boolean);

  const handleToggleOperator = (operatorId: string) => {
    setExpandedOperatorId(expandedOperatorId === operatorId ? null : operatorId);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Image Gallery */}
      <TrekImageGallery images={trek.images} trekName={trek.name} />

      {/* Trek Overview */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-[#2F6F4E]">Home</Link>
          <span>/</span>
          <Link href="/treks" className="hover:text-[#2F6F4E]">Treks</Link>
          <span>/</span>
          <span className="text-[#1C1E1A] font-medium">{trek.name}</span>
        </div>

        {/* Trek Title & Quick Info */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-4xl font-bold text-[#1C1E1A]">{trek.name}</h1>
                {trek.isPopular && (
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1.5 rounded-full text-xs font-bold">
                    ⭐ Popular
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-lg">{trek.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-lg font-semibold">{trek.rating}</span>
                <span className="text-gray-600">({trek.reviews} reviews)</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600 mb-1">Starting from</div>
              <div className="text-4xl font-bold text-[#2F6F4E]">
                ₹{trek.price.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#F7F8F5] rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">Duration</div>
              <div className="text-lg font-bold text-[#1C1E1A]">{trek.duration}</div>
            </div>
            <div className="bg-[#F7F8F5] rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">Difficulty</div>
              <div className="text-lg font-bold text-[#1C1E1A]">{trek.difficulty}</div>
            </div>
            <div className="bg-[#F7F8F5] rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">Max Altitude</div>
              <div className="text-lg font-bold text-[#1C1E1A]">
                {trek.altitude.toLocaleString('en-IN')} ft
              </div>
            </div>
            <div className="bg-[#F7F8F5] rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">Best Season</div>
              <div className="text-lg font-bold text-[#1C1E1A]">
                {trek.bestSeasons.join(', ')}
              </div>
            </div>
          </div>
        </div>

        {/* About the Trek */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">About the Trek</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">{trek.description}</p>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-[#1C1E1A] mb-3">Highlights</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {trek.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-[#2F6F4E]">✓</span>
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <h3 className="text-lg font-semibold text-[#1C1E1A] mb-2">Trek Type</h3>
              <div className="flex flex-wrap gap-2">
                {trek.trekType.map((type, idx) => (
                  <span key={idx} className="px-3 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-full text-sm">
                    {type}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#1C1E1A] mb-2">Experience Style</h3>
              <span className="px-3 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-full text-sm inline-block">
                {trek.experienceStyle}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#1C1E1A] mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {trek.tags.slice(0, 2).map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">Key Facts</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <div className="bg-[#2F6F4E] p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Max Altitude</div>
                <div className="font-bold text-[#1C1E1A]">~{trek.altitude.toLocaleString('en-IN')} ft</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-[#2F6F4E] p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Duration</div>
                <div className="font-bold text-[#1C1E1A]">{trek.duration}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-[#2F6F4E] p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Best Months</div>
                <div className="font-bold text-[#1C1E1A]">{trek.bestSeasons.join(', ')}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-[#2F6F4E] p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Fitness Level</div>
                <div className="font-bold text-[#1C1E1A]">{trek.difficulty}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Available Operators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">Available Operators</h2>
            <p className="text-gray-600">
              Compare offerings from {operatorOfferings.length} verified operators and choose what suits you best.
            </p>
          </div>

          {operatorOfferings.length > 0 ? (
            <div className="space-y-4">
              {operatorOfferings.map((offering) => {
                const operator = featuredOperators.find(op => op.id === offering.operatorId);
                if (!operator) return null;
                
                return (
                  <OperatorOfferingCard
                    key={offering.operatorId}
                    offering={offering}
                    operator={operator}
                    isExpanded={expandedOperatorId === offering.operatorId}
                    onToggle={() => handleToggleOperator(offering.operatorId)}
                  />
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <h3 className="text-xl font-bold text-gray-700 mb-2">No operators available yet</h3>
              <p className="text-gray-600">Check back soon for operator offerings for this trek.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

