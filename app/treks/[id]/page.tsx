"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { useTrek } from "@/app/lib/hooks/treks/useTreks";
import { useOfferingsByTrek } from "@/app/lib/hooks/offerings/useOfferings";
import { useReviewsByTrek } from "@/app/lib/hooks/reviews/useReviews";
import { useTrekImages } from "@/app/lib/hooks/offering-images";
import TrekImageGallery from "@/app/components/treks/TrekImageGallery";
import OperatorOfferingCard from "@/app/components/treks/OperatorOfferingCard";
import { BookingModal } from "@/app/components/common/BookingModal";

interface TrekDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function TrekDetailPage({ params }: TrekDetailPageProps) {
  const { id } = use(params);
  const {
    data: apiTrek,
    isLoading: trekLoading,
    isError: trekError,
  } = useTrek(id);
  const { data: offerings, isLoading: offeringsLoading } =
    useOfferingsByTrek(id);
  const { data: reviews } = useReviewsByTrek(id);

  // Fetch all operator images for hero carousel
  const { data: trekImagesData } = useTrekImages(id, {
    limit: 100,
  });

  // Use only API data
  const trek = apiTrek;

  const [expandedOperatorId, setExpandedOperatorId] = useState<string | null>(
    null,
  );
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedOffering, setSelectedOffering] = useState<any>(null);

  if (!trekLoading && !trek) {
    notFound();
  }

  // Use only API offerings
  const operatorOfferings = offerings || [];

  const handleToggleOperator = (operatorId: string) => {
    setExpandedOperatorId(
      expandedOperatorId === operatorId ? null : operatorId,
    );
  };

  const handleBookNow = (offering: any) => {
    setSelectedOffering(offering);
    setBookingModalOpen(true);
  };

  if (trekLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#2F6F4E] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading trek details...</p>
        </div>
      </div>
    );
  }

  if (!trek) return null;

  // Helper to safely access optional fields for both API and mock data
  const getImages = () => (trek as any).images || [trek.mainImage];
  const getIsPopular = () => (trek as any).isPopular || false;
  const getBestSeasons = () => (trek as any).bestSeasons || [];
  const getHighlights = () => (trek as any).highlights || [];
  const getTrekType = () => (trek as any).trekType || [];
  const getExperienceStyle = () => (trek as any).experienceStyle || "";
  const getTags = () => (trek as any).tags || [];

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      {/* Image Gallery */}
      <TrekImageGallery
        images={getImages()}
        trekName={trek.title}
        operatorImages={trekImagesData?.images || []}
      />

      {/* Trek Overview */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
          <Link href="/" className="hover:text-[#2F6F4E]">
            Home
          </Link>
          <span>/</span>
          <Link href="/treks" className="hover:text-[#2F6F4E]">
            Treks
          </Link>
          <span>/</span>
          <span className="text-[#1C1E1A] font-medium">{trek.title}</span>
        </div>

        {/* Trek Title & Quick Info */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-4xl font-bold text-[#1C1E1A]">
                  {trek.title}
                </h1>
                {getIsPopular() && (
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1.5 rounded-full text-xs font-bold">
                    ⭐ Popular
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-lg">{trek.location}</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#F7F8F5] rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">Duration</div>
              <div className="text-lg font-bold text-[#1C1E1A]">
                {trek.duration}
              </div>
            </div>
            <div className="bg-[#F7F8F5] rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">Difficulty</div>
              <div className="text-lg font-bold text-[#1C1E1A]">
                {trek.difficulty}
              </div>
            </div>
            <div className="bg-[#F7F8F5] rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">Max Altitude</div>
              <div className="text-lg font-bold text-[#1C1E1A]">
                {trek.altitude.toLocaleString("en-IN")} ft
              </div>
            </div>
            <div className="bg-[#F7F8F5] rounded-xl p-4">
              <div className="text-sm text-gray-600 mb-1">Best Season</div>
              <div className="text-lg font-bold text-[#1C1E1A]">
                {getBestSeasons().length > 0
                  ? getBestSeasons().join(", ")
                  : "All year"}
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
          <h2 className="text-2xl font-bold text-[#1C1E1A] mb-4">
            About the Trek
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            {trek.description}
          </p>

          {getHighlights().length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-bold text-[#1C1E1A] mb-3">
                Highlights
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {getHighlights().map((highlight: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-[#2F6F4E]">✓</span>
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-4">
            {getTrekType().length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-[#1C1E1A] mb-2">
                  Trek Type
                </h3>
                <div className="flex flex-wrap gap-2">
                  {getTrekType().map((type: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-full text-sm"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {getExperienceStyle() && (
              <div>
                <h3 className="text-lg font-semibold text-[#1C1E1A] mb-2">
                  Experience Style
                </h3>
                <span className="px-3 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-full text-sm inline-block">
                  {getExperienceStyle()}
                </span>
              </div>
            )}
            {getTags().length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-[#1C1E1A] mb-2">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {getTags()
                    .slice(0, 2)
                    .map((tag: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                </div>
              </div>
            )}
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
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Max Altitude</div>
                <div className="font-bold text-[#1C1E1A]">
                  ~{trek.altitude.toLocaleString("en-IN")} ft
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-[#2F6F4E] p-2 rounded-lg">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Duration</div>
                <div className="font-bold text-[#1C1E1A]">{trek.duration}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-[#2F6F4E] p-2 rounded-lg">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Best Months</div>
                <div className="font-bold text-[#1C1E1A]">
                  {getBestSeasons().length > 0
                    ? getBestSeasons().join(", ")
                    : "All year"}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-[#2F6F4E] p-2 rounded-lg">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Fitness Level</div>
                <div className="font-bold text-[#1C1E1A]">
                  {trek.difficulty}
                </div>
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
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-2">
              Available Operators
            </h2>
            <p className="text-gray-600">
              Compare offerings from {operatorOfferings.length} verified
              operators and choose what suits you best.
            </p>
          </div>

          {operatorOfferings.length > 0 ? (
            <div className="space-y-4">
              {operatorOfferings.map((offering: any) => {
                // Create operator object from API offering data
                if (!offering.operatorName) return null;

                const operator = {
                  id: offering.operatorId,
                  operatorName: offering.operatorName,
                  operatorLogo: offering.operatorLogo,
                  email: "",
                  contactNumber: "",
                  operatingRegion: offering.trekLocation || "",
                  established: "",
                  totalOfferings: 0,
                  totalReviews: offering.reviewCount || 0,
                  averageRating: 0,
                  status: "approved" as const,
                  specializations: [],
                };

                return (
                  <OperatorOfferingCard
                    key={offering.id}
                    offering={offering}
                    operator={operator}
                    isExpanded={expandedOperatorId === offering.operatorId}
                    onToggle={() => handleToggleOperator(offering.operatorId)}
                    onBook={(offering, selectedDate) => {
                      setSelectedOffering({ ...offering, selectedDate });
                      setBookingModalOpen(true);
                    }}
                  />
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <h3 className="text-xl font-bold text-gray-700 mb-2">
                No operators available yet
              </h3>
              <p className="text-gray-600">
                Check back soon for operator offerings for this trek.
              </p>
            </div>
          )}
        </motion.div>

        {/* Reviews Section */}
        {reviews && reviews.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12"
          >
            <h2 className="text-3xl font-bold text-[#1C1E1A] mb-6">
              Traveller Reviews
            </h2>
            <div className="space-y-4">
              {reviews.slice(0, 5).map(review => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-[#1C1E1A]">
                        {review.userName}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-5 h-5 ${i < review.rating ? "text-yellow-400" : "text-gray-300"}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  {review.comment && (
                    <p className="text-gray-700 mb-3">{review.comment}</p>
                  )}
                  {review.operatorResponse && (
                    <div className="mt-3 pl-4 border-l-4 border-[#2F6F4E] bg-[#F7F8F5] p-3 rounded">
                      <p className="text-sm font-semibold text-[#2F6F4E] mb-1">
                        Operator Response:
                      </p>
                      <p className="text-sm text-gray-700">
                        {review.operatorResponse}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Booking Modal */}
      {selectedOffering && (
        <BookingModal
          open={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          offeringId={selectedOffering.id}
          offeringPrice={selectedOffering.price}
          trekTitle={trek?.title || ""}
          operatorName={selectedOffering.operatorName || ""}
          selectedDate={selectedOffering.selectedDate}
        />
      )}
    </div>
  );
}
