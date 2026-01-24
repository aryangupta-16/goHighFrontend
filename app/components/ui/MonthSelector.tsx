"use client";

import React from "react";

interface MonthSelectorProps {
  value?: number;
  onChange: (month: number | undefined) => void;
  label?: string;
  allowClear?: boolean;
  className?: string;
}

const MONTHS = [
  { value: 1, label: "January", short: "Jan" },
  { value: 2, label: "February", short: "Feb" },
  { value: 3, label: "March", short: "Mar" },
  { value: 4, label: "April", short: "Apr" },
  { value: 5, label: "May", short: "May" },
  { value: 6, label: "June", short: "Jun" },
  { value: 7, label: "July", short: "Jul" },
  { value: 8, label: "August", short: "Aug" },
  { value: 9, label: "September", short: "Sep" },
  { value: 10, label: "October", short: "Oct" },
  { value: 11, label: "November", short: "Nov" },
  { value: 12, label: "December", short: "Dec" },
];

const getSeasonColor = (month: number) => {
  if (month >= 12 || month <= 2) return "bg-blue-100 text-blue-700 border-blue-300"; // Winter
  if (month >= 3 && month <= 5) return "bg-green-100 text-green-700 border-green-300"; // Spring
  if (month >= 6 && month <= 8) return "bg-orange-100 text-orange-700 border-orange-300"; // Summer
  return "bg-amber-100 text-amber-700 border-amber-300"; // Fall
};

export function MonthSelector({
  value,
  onChange,
  label = "Month",
  allowClear = true,
  className = "",
}: MonthSelectorProps) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
          {label}
        </label>
      )}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {allowClear && (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className={`px-3 py-2 text-sm font-medium rounded-lg border-2 transition-all ${
              value === undefined
                ? "bg-[#2F6F4E] text-white border-[#2F6F4E]"
                : "bg-white text-gray-700 border-gray-300 hover:border-[#2F6F4E]"
            }`}
          >
            All
          </button>
        )}
        {MONTHS.map((month) => (
          <button
            key={month.value}
            type="button"
            onClick={() => onChange(month.value)}
            className={`px-3 py-2 text-sm font-medium rounded-lg border-2 transition-all ${
              value === month.value
                ? getSeasonColor(month.value)
                : "bg-white text-gray-700 border-gray-300 hover:border-[#2F6F4E]"
            }`}
            title={month.label}
          >
            {month.short}
          </button>
        ))}
      </div>
    </div>
  );
}

export function getMonthName(month: number, format: "short" | "long" = "long"): string {
  const monthData = MONTHS.find((m) => m.value === month);
  if (!monthData) return "";
  return format === "short" ? monthData.short : monthData.label;
}

export function getMonthBadgeColor(month?: number): string {
  if (!month) return "bg-gray-100 text-gray-700 border-gray-300";
  return getSeasonColor(month);
}
