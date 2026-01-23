"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  TrendingUp,
  AttachMoney,
  PeopleAlt,
  RateReview,
  ArrowForward,
  AccessTime,
} from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { DataTable, DataTableColumn } from "@/app/components/ui/Table";
import { useOperatorDashboard } from "@/app/lib/hooks/operators/useOperators";

type TopTrekRow = {
  trekTitle: string;
  bookingCount: number;
  revenue: number;
};

type UpcomingDeparture = {
  date: string;
  trekTitle: string;
  bookedSeats: number;
  totalSeats: number;
};

function Sparkline() {
  const path = useMemo(() => {
    // Placeholder points for sparkline - can be enhanced with actual data later
    const sparklinePoints = [40, 52, 48, 60, 72, 68, 80, 75, 90];
    const max = Math.max(...sparklinePoints);
    const min = Math.min(...sparklinePoints);
    const range = max - min || 1;
    const width = 200;
    const height = 60;
    return sparklinePoints
      .map((v, i) => {
        const x = (i / (sparklinePoints.length - 1)) * width;
        const y = height - ((v - min) / range) * height;
        return `${i === 0 ? "M" : "L"}${x},${y}`;
      })
      .join(" ");
  }, []);

  return (
    <svg viewBox="0 0 200 60" className="w-full h-16" role="presentation">
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2F6F4E" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2F6F4E" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L200,60 L0,60 Z`} fill="url(#spark)" stroke="none" />
      <path
        d={path}
        fill="none"
        stroke="#2F6F4E"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </svg>
  );
}

function RevenueBars({ topTreks }: { topTreks: TopTrekRow[] }) {
  if (!topTreks || topTreks.length === 0) {
    return (
      <div className="text-sm text-[#6B7280] text-center py-4">
        No revenue data available
      </div>
    );
  }

  const totalRevenue = topTreks.reduce((sum, t) => sum + t.revenue, 0);

  return (
    <div className="space-y-3">
      {topTreks.slice(0, 5).map(trek => {
        const percentage =
          totalRevenue > 0
            ? ((trek.revenue / totalRevenue) * 100).toFixed(1)
            : 0;
        return (
          <div key={trek.trekTitle} className="space-y-1">
            <div className="flex justify-between text-sm text-[#4B5563]">
              <span className="truncate">{trek.trekTitle}</span>
              <span>{percentage}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2F6F4E] to-[#1f533a]"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function OperatorDashboard() {
  const router = useRouter();
  const { data: dashboard, isLoading, error } = useOperatorDashboard();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center space-y-4 max-w-md px-4">
          <p className="text-lg text-[#DC2626]">Failed to load dashboard</p>
          <p className="text-sm text-[#6B7280]">
            {error instanceof Error ? error.message : "Please try again later"}
          </p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  const totalBookings = dashboard.totalBookings ?? 0;
  const totalRevenue = dashboard.totalRevenue ?? 0;
  const activeOfferings = dashboard.activeOfferings ?? 0;
  const totalOfferings = dashboard.totalOfferings ?? 0;
  const totalReviews = dashboard.totalReviews ?? 0;
  const averageRating = dashboard.averageRating ?? 0;
  const topTreks = dashboard.topTreks || [];
  const upcomingDepartures = dashboard.upcomingDepartures || [];

  const kpiCards = [
    {
      label: "Total Bookings",
      value: totalBookings.toString(),
      trend: `${upcomingDepartures.length} upcoming departures`,
      icon: PeopleAlt,
    },
    {
      label: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString()}`,
      trend: "Lifetime revenue",
      icon: AttachMoney,
    },
    {
      label: "Active Offerings",
      value: `${activeOfferings}/${totalOfferings}`,
      trend: `${totalOfferings} total offerings`,
      icon: TrendingUp,
    },
    {
      label: "Reviews",
      value: totalReviews.toString(),
      trend: `Avg rating ${averageRating.toFixed(1)}`,
      icon: RateReview,
    },
  ];

  const trekColumns: DataTableColumn<TopTrekRow>[] = [
    { id: "trekTitle", label: "Trek" },
    {
      id: "bookingCount",
      label: "Bookings",
      render: row => <span>{row.bookingCount}</span>,
    },
    {
      id: "revenue",
      label: "Revenue",
      render: row => (
        <span className="font-semibold text-[#2F6F4E]">
          ₹{row.revenue.toLocaleString()}
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
              Operator Dashboard
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
              Welcome back
            </h1>
            <p className="text-[#6B7280] mt-1">
              Track bookings, revenue, and keep your treks healthy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              className="px-6 py-3"
              onClick={() => router.push("/operator/treks/add")}
            >
              Add a Trek
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map(card => (
            <div
              key={card.label}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#6B7280]">{card.label}</p>
                <card.icon className="text-[#2F6F4E]" />
              </div>
              <div className="text-2xl font-bold text-[#1C1E1A]">
                {card.value}
              </div>
              <p className="text-sm text-[#2F6F4E] mt-1">{card.trend}</p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm text-[#6B7280]">Bookings trend</p>
                <h3 className="text-xl font-bold text-[#1C1E1A]">
                  Last 9 weeks
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-sm text-[#2F6F4E] bg-[#E6F2EC] px-3 py-1 rounded-full">
                <TrendingUp className="w-4 h-4" />
                +18%
              </span>
            </div>
            <Sparkline />
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm text-[#6B7280]">Revenue split</p>
                <h3 className="text-xl font-bold text-[#1C1E1A]">Top treks</h3>
              </div>
              <AttachMoney className="text-[#2F6F4E]" />
            </div>
            <RevenueBars topTreks={topTreks} />
          </div>
        </div>

        {/* Tables */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1C1E1A]">
                Top performing treks
              </h3>
              <Button
                variant="outline"
                className="px-4 py-2"
                onClick={() => router.push("/operator/treks-inventory")}
              >
                View all
              </Button>
            </div>
            {topTreks.length > 0 ? (
              <DataTable columns={trekColumns} rows={topTreks} dense />
            ) : (
              <div className="text-center py-8 text-[#6B7280]">
                <p>No trek data available</p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1C1E1A]">
                Upcoming departures
              </h3>
              <ArrowForward className="text-[#6B7280]" />
            </div>
            {upcomingDepartures.length > 0 ? (
              <div className="space-y-3">
                {upcomingDepartures.map((dep, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 flex items-center justify-between"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-[#1C1E1A] font-semibold truncate">
                        {dep.trekTitle}
                      </p>
                      <p className="text-sm text-[#6B7280] flex items-center gap-1">
                        <AccessTime fontSize="small" />
                        {new Date(dep.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#2F6F4E] whitespace-nowrap ml-2">
                      {dep.bookedSeats}/{dep.totalSeats} booked
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-[#6B7280]">
                <p>No upcoming departures</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
