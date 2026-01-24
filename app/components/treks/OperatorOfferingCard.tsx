"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Select } from "@/app/components/ui/Select";
import { useOfferingDates } from "@/app/lib/hooks/offerings/useOfferings";
import { useOfferingImages } from "@/app/lib/hooks/offering-images";

interface OperatorOfferingCardProps {
  offering: any;
  operator: any;
  isExpanded: boolean;
  onToggle: () => void;
  onBook?: (offering: any, selectedDate: string) => void;
}

export default function OperatorOfferingCard({
  offering,
  operator,
  isExpanded,
  onToggle,
  onBook,
}: OperatorOfferingCardProps) {
  const [selectedDate, setSelectedDate] = useState("");
  const [imageError, setImageError] = useState(false);

  // Fetch offering dates separately
  const { data: offeringDates, isLoading: datesLoading } = useOfferingDates(
    offering.id,
  );

  // Fetch images for this offering
  const { data: offeringImagesData, isLoading: imagesLoading } =
    useOfferingImages(offering.id, {
      limit: 50,
    });

  const availableDates = offeringDates || [];
  const offeringImages = offeringImagesData?.images || [];
  const inclusions = offering.inclusions || [];
  const exclusions = offering.exclusions || [];
  const groupSizeMin = offering.groupSize?.min || offering.groupSizeMin || 0;
  const groupSizeMax = offering.groupSize?.max || offering.groupSizeMax || 0;
  const stayType = offering.stayType || "Not specified";
  const rating = offering.rating || operator.averageRating || 0;
  const cancellationPolicy =
    offering.cancellationPolicy || "Contact operator for cancellation policy";

  const getNextAvailableDate = () => {
    if (datesLoading) {
      return "Loading dates...";
    }
    if (availableDates.length > 0) {
      return new Date(availableDates[0].departureDate).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
        },
      );
    }
    return "Contact for dates";
  };

  const getItinerary = () => {
    if (Array.isArray(offering.itinerary)) {
      return offering.itinerary;
    }
    if (typeof offering.itinerary === "object" && offering.itinerary !== null) {
      return Object.entries(offering.itinerary).map(([key, value]: any) => ({
        day: parseInt(key) || 0,
        title: value.title || `Day ${key}`,
        description: value.description || "",
        activities: value.activities || [],
      }));
    }
    return [];
  };

  const itinerary = getItinerary();

  return (
    <motion.div
      layout
      className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-transparent hover:border-[#2F6F4E] transition-colors"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 flex-1">
            <div className="relative w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-[#2F6F4E] to-[#1C4532]">
              {!imageError ? (
                <Image
                  src={operator.operatorLogo || ""}
                  alt={operator.operatorName}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl">
                  {operator.operatorName.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-[#1C1E1A] truncate">
                  {operator.operatorName}
                </h3>
                {operator.isVerified && (
                  <span className="text-[#2F6F4E]" title="Verified Operator">
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
                {rating > 0 && (
                  <>
                    <div className="flex items-center gap-1">
                      <svg
                        className="w-4 h-4 text-yellow-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="font-semibold">{rating.toFixed(1)}</span>
                      {operator.totalReviews > 0 && (
                        <span>({operator.totalReviews})</span>
                      )}
                    </div>
                    <span>•</span>
                  </>
                )}
                <span>Est. {operator.established || "N/A"}</span>
              </div>
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <div className="text-sm text-gray-600 mb-1">Starting from</div>
            <div className="text-2xl font-bold text-[#2F6F4E] mb-2">
              ₹{offering.price.toLocaleString("en-IN")}
            </div>
            <button
              onClick={onToggle}
              className="px-5 py-2 bg-[#2F6F4E] text-white rounded-xl font-medium hover:bg-[#265940] transition-all text-sm"
            >
              {isExpanded ? "Hide Details" : "View Details"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Next Date</div>
            <div className="text-sm font-semibold text-[#1C1E1A]">
              {getNextAvailableDate()}
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Group Size</div>
            <div className="text-sm font-semibold text-[#1C1E1A]">
              {groupSizeMin > 0
                ? `${groupSizeMin}-${groupSizeMax} people`
                : "Contact operator"}
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-1">Stay Type</div>
            <div className="text-sm font-semibold text-[#1C1E1A] truncate">
              {stayType}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-100 overflow-visible"
          >
            <div className="p-6 space-y-6">
              {/* Operator Images Gallery */}
              {offeringImages.length > 0 && (
                <div>
                  <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">
                    📸 Photos by {operator.operatorName} (
                    {offeringImages.length})
                  </h4>
                  {imagesLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2F6F4E]"></div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {offeringImages.map(image => (
                        <div
                          key={image.id}
                          className="relative aspect-video rounded-lg overflow-hidden bg-gray-200 group"
                        >
                          <Image
                            src={image.imageUrl}
                            alt={image.caption || "Trek image"}
                            fill
                            className="object-cover transition-transform group-hover:scale-110"
                            sizes="(max-width: 768px) 50vw, 33vw"
                          />
                          {image.caption && (
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="absolute bottom-0 left-0 right-0 p-3">
                                <p className="text-white text-sm font-medium line-clamp-2">
                                  {image.caption}
                                </p>
                                {image.month && (
                                  <p className="text-white/80 text-xs mt-1">
                                    Month:{" "}
                                    {new Date(
                                      2024,
                                      image.month - 1,
                                    ).toLocaleString("en-IN", {
                                      month: "long",
                                    })}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {itinerary.length > 0 && (
                <div>
                  <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">
                    Day-wise Itinerary
                  </h4>
                  <div className="space-y-3">
                    {itinerary.map((day: any, idx: number) => (
                      <div
                        key={idx}
                        className="border-l-4 border-[#2F6F4E] pl-4 py-2"
                      >
                        <div className="font-semibold text-[#1C1E1A] mb-1">
                          Day {day.day}: {day.title}
                        </div>
                        {day.description && (
                          <p className="text-sm text-gray-600 mb-2">
                            {day.description}
                          </p>
                        )}
                        {day.activities && day.activities.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {day.activities.map(
                              (activity: string, actIdx: number) => (
                                <span
                                  key={actIdx}
                                  className="text-xs px-2 py-1 bg-[#F7F8F5] text-[#2F6F4E] rounded-full"
                                >
                                  {activity}
                                </span>
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(inclusions.length > 0 || exclusions.length > 0) && (
                <div className="grid md:grid-cols-2 gap-6">
                  {inclusions.length > 0 && (
                    <div>
                      <h4 className="text-lg font-bold text-[#1C1E1A] mb-3">
                        ✅ Inclusions
                      </h4>
                      <ul className="space-y-2">
                        {inclusions.map((item: string, idx: number) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-gray-700"
                          >
                            <span className="text-green-500 mt-1">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {exclusions.length > 0 && (
                    <div>
                      <h4 className="text-lg font-bold text-[#1C1E1A] mb-3">
                        ❌ Exclusions
                      </h4>
                      <ul className="space-y-2">
                        {exclusions.map((item: string, idx: number) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-gray-700"
                          >
                            <span className="text-red-500 mt-1">✕</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <h4 className="font-semibold text-[#1C1E1A] mb-2">
                  📋 Cancellation Policy
                </h4>
                <p className="text-sm text-gray-700">{cancellationPolicy}</p>
              </div>

              {availableDates.length > 0 ? (
                <div className="bg-[#F7F8F5] rounded-xl p-6">
                  <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">
                    Select Date & Book
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <Select
                        label="Choose a Date"
                        options={[
                          {
                            value: "",
                            label: datesLoading
                              ? "Loading dates..."
                              : "Select a date",
                          },
                          ...availableDates.map((dateInfo: any) => ({
                            value: dateInfo.departureDate,
                            label: `${new Date(
                              dateInfo.departureDate,
                            ).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}${dateInfo.availableSeats ? ` (${dateInfo.availableSeats} seats available)` : ""}`,
                          })),
                        ]}
                        value={selectedDate}
                        onChange={value => setSelectedDate(value)}
                      />
                    </div>

                    <button
                      disabled={!selectedDate || datesLoading}
                      onClick={() => onBook?.(offering, selectedDate)}
                      className="w-full py-4 bg-[#2F6F4E] text-white rounded-xl font-bold text-lg hover:bg-[#265940] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {selectedDate
                        ? `Book Now for ₹${offering.price.toLocaleString("en-IN")}`
                        : "Select a date to book"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-[#F7F8F5] rounded-xl p-6 text-center">
                  <h4 className="text-lg font-bold text-[#1C1E1A] mb-2">
                    Contact for Booking
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Dates are not listed online. Please contact the operator
                    directly.
                  </p>
                  <button className="px-6 py-3 bg-[#2F6F4E] text-white rounded-xl font-medium hover:bg-[#265940] transition-all">
                    Contact Operator
                  </button>
                </div>
              )}

              {offering.reviews && offering.reviews.length > 0 && (
                <div>
                  <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">
                    Reviews
                  </h4>
                  <div className="space-y-3">
                    {offering.reviews.map((review: any) => (
                      <div
                        key={review.id}
                        className="bg-white border border-gray-200 rounded-xl p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-semibold text-[#1C1E1A]">
                            {review.userName}
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, idx) => (
                              <svg
                                key={idx}
                                className={`w-4 h-4 ${
                                  idx < review.rating
                                    ? "text-yellow-400 fill-current"
                                    : "text-gray-300"
                                }`}
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">
                          {review.comment}
                        </p>
                        <div className="text-xs text-gray-500 mt-2">
                          {new Date(review.date).toLocaleDateString("en-IN")}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
