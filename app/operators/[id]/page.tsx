'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { notFound } from 'next/navigation';
import { featuredOperators } from '@/app/data/operators';
import { getTreksForOperator } from '@/app/data/trek-operators';
import { featuredTreks } from '@/app/data/treks';
import OperatorTrekCard from '@/app/components/operators/OperatorTrekCard';

export default function OperatorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const operator = featuredOperators.find(op => op.id === id);
  const [imageError, setImageError] = useState(false);

  if (!operator) {
    notFound();
  }

  // Get treks offered by this operator
  const operatorTrekOfferings = getTreksForOperator(id);
  const operatorTreks = operatorTrekOfferings.map(offering => {
    const trek = featuredTreks.find(t => t.id === offering.trekId);
    return trek ? { ...trek, operatorPrice: offering.price } : null;
  }).filter(Boolean);

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <Link href="/operators" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to All Operators</span>
          </Link>

          {/* Operator Summary */}
          <div className="flex items-start gap-6 flex-wrap">
            {/* Logo */}
            <div className="relative w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-white shadow-xl">
              {!imageError ? (
                <Image
                  src={operator.logo}
                  alt={operator.name}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2F6F4E] to-[#1C4532]">
                  <span className="text-white font-bold text-4xl">{operator.name.charAt(0)}</span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-4xl font-bold">{operator.name}</h1>
                {operator.verified && (
                  <span className="bg-white text-[#2F6F4E] px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 text-white/90 mb-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-semibold text-lg">{operator.rating}</span>
                  <span>({operator.reviews} reviews)</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Based in {operator.location}</span>
                </div>
                <span>•</span>
                <span>{operator.yearsExperience}+ years experience</span>
              </div>

              <p className="text-white/90 text-lg">{operator.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">About {operator.name}</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            {operator.aboutLong || operator.description}
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-[#1C1E1A] mb-2">Specialization</h3>
              <p className="text-gray-700">{operator.specialization}</p>
            </div>
            <div>
              <h3 className="font-semibold text-[#1C1E1A] mb-2">Operating Regions</h3>
              <div className="flex flex-wrap gap-2">
                {operator.regions.slice(0, 3).map((region, idx) => (
                  <span key={idx} className="px-2 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-lg text-sm">
                    {region}
                  </span>
                ))}
                {operator.regions.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg text-sm">
                    +{operator.regions.length - 3} more
                  </span>
                )}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-[#1C1E1A] mb-2">Trip Style</h3>
              <span className="px-3 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-lg text-sm inline-block">
                {operator.tripStyle}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Safety & Credibility */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">Safety & Credibility</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {operator.safetyFeatures && operator.safetyFeatures.length > 0 ? (
              <div>
                <h3 className="font-semibold text-[#1C1E1A] mb-3">Safety Features</h3>
                <ul className="space-y-2">
                  {operator.safetyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-[#2F6F4E] mt-1">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div>
                <h3 className="font-semibold text-[#1C1E1A] mb-3">Safety Features</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className="text-[#2F6F4E] mt-1">✓</span>
                    <span>Verified by platform</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className="text-[#2F6F4E] mt-1">✓</span>
                    <span>Experienced local guides</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className="text-[#2F6F4E] mt-1">✓</span>
                    <span>First-aid trained staff</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <span className="text-[#2F6F4E] mt-1">✓</span>
                    <span>Emergency protocols followed</span>
                  </li>
                </ul>
              </div>
            )}

            <div>
              <h3 className="font-semibold text-[#1C1E1A] mb-3">Key Metrics</h3>
              <div className="space-y-3">
                {operator.responseTime && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Response Time</span>
                    <span className="font-semibold text-[#2F6F4E]">{operator.responseTime}</span>
                  </div>
                )}
                {operator.completionRate && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Completion Rate</span>
                    <span className="font-semibold text-[#2F6F4E]">{operator.completionRate}%</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Treks Offered</span>
                  <span className="font-semibold text-[#2F6F4E]">{operator.treksOffered}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-semibold text-[#2F6F4E]">{operator.yearsExperience}+ years</span>
                </div>
              </div>
            </div>
          </div>

          {operator.certifications && operator.certifications.length > 0 && (
            <div className="border-t border-gray-100 pt-6">
              <h3 className="font-semibold text-[#1C1E1A] mb-3">Certifications</h3>
              <div className="flex flex-wrap gap-2">
                {operator.certifications.map((cert, idx) => (
                  <span key={idx} className="px-3 py-2 bg-[#F7F8F5] text-[#2F6F4E] rounded-lg text-sm font-medium border border-[#2F6F4E]/20">
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Trips/Treks Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">Trips by {operator.name}</h2>
            <p className="text-gray-600">
              Explore {operatorTreks.length} amazing {operator.experienceType.toLowerCase()} {operatorTreks.length === 1 ? 'experience' : 'experiences'} offered by this operator.
            </p>
          </div>

          {operatorTreks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {operatorTreks.map((trek: any, index: number) => (
                <OperatorTrekCard 
                  key={trek.id} 
                  trek={trek} 
                  operatorPrice={trek.operatorPrice}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-bold text-gray-700 mb-2">No trips available yet</h3>
              <p className="text-gray-600">Check back soon for trip offerings from this operator.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
