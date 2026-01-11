"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  TrendingUp,
  AttachMoney,
  PeopleAlt,
  EventAvailable,
  ArrowForward,
  AccessTime,
} from "@mui/icons-material";
import { Button } from "@/app/components/ui/Button";
import { DataTable, DataTableColumn } from "@/app/components/ui/Table";
import { featuredTreks } from "@/app/data/treks";

type TopTrekRow = {
  id: string;
  name: string;
  location: string;
  bookings: number;
  rating: number;
  status: "live" | "draft" | "review";
};

type UpcomingDeparture = {
  id: string;
  trek: string;
  date: string;
  seatsLeft: number;
};

const kpiCards = [
  {
    label: "Total Bookings (30d)",
    value: "284",
    trend: "+18% vs last month",
    icon: PeopleAlt,
  },
  {
    label: "Revenue (30d)",
    value: "₹12,80,930",
    trend: "+12% vs last month",
    icon: AttachMoney,
  },
  {
    label: "Conversion",
    value: "4.6%",
    trend: "+0.8pp",
    icon: TrendingUp,
  },
  {
    label: "Pending Requests",
    value: "6",
    trend: "Action needed",
    icon: EventAvailable,
  },
];

const sparklinePoints = [40, 52, 48, 60, 72, 68, 80, 75, 90];

const revenueSplit = [
  { label: "Kedarkantha", value: 32 },
  { label: "Hampta Pass", value: 24 },
  { label: "Kashmir Lakes", value: 18 },
  { label: "Valley of Flowers", value: 14 },
  { label: "Other", value: 12 },
];

const departures: UpcomingDeparture[] = [
  { id: "dep-1", trek: "Kedarkantha", date: "Jan 28, 2026", seatsLeft: 6 },
  { id: "dep-2", trek: "Hampta Pass", date: "Feb 04, 2026", seatsLeft: 10 },
  {
    id: "dep-3",
    trek: "Kashmir Great Lakes",
    date: "Feb 12, 2026",
    seatsLeft: 4,
  },
];

function Sparkline() {
  const path = useMemo(() => {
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

function RevenueBars() {
  const max = Math.max(...revenueSplit.map((r) => r.value));
  return (
    <div className="space-y-3">
      {revenueSplit.map((item) => (
        <div key={item.label} className="space-y-1">
          <div className="flex justify-between text-sm text-[#4B5563]">
            <span>{item.label}</span>
            <span>{item.value}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#E5E7EB] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2F6F4E] to-[#1f533a]"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function OperatorDashboard() {
  const router = useRouter();

  const topTreks: TopTrekRow[] = useMemo(
    () =>
      featuredTreks.slice(0, 5).map((t, idx) => ({
        id: t.id,
        name: t.name,
        location: t.location,
        bookings: 120 - idx * 12,
        rating: t.rating,
        status: idx % 3 === 0 ? "live" : idx % 3 === 1 ? "draft" : "review",
      })),
    []
  );

  const trekColumns: DataTableColumn<TopTrekRow>[] = [
    { id: "name", label: "Trek" },
    { id: "location", label: "Location" },
    { id: "bookings", label: "Bookings" },
    {
      id: "rating",
      label: "Rating",
      render: (row) => (
        <span className="inline-flex items-center gap-1 text-[#1C1E1A] font-semibold">
          {row.rating.toFixed(1)}
        </span>
      ),
    },
    {
      id: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            row.status === "live"
              ? "bg-[#E6F2EC] text-[#2F6F4E]"
              : row.status === "draft"
              ? "bg-[#F3F4F6] text-[#374151]"
              : "bg-[#FFF7ED] text-[#B45309]"
          }`}
        >
          {row.status === "review"
            ? "In Review"
            : row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      ),
    },
    {
      id: "actions",
      label: "Actions",
      render: (row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="px-4 py-2"
            onClick={() => router.push(`/treks/${row.id}`)}
          >
            View
          </Button>
          <Button
            variant="secondary"
            className="px-4 py-2"
            onClick={() => router.push(`/operator/treks/${row.id}/edit`)}
          >
            Edit
          </Button>
        </div>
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
          {kpiCards.map((card) => (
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
            <RevenueBars />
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
                onClick={() => router.push("/operator/treks")}
              >
                Manage treks
              </Button>
            </div>
            <DataTable columns={trekColumns} rows={topTreks} dense />
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1C1E1A]">
                Upcoming departures
              </h3>
              <ArrowForward className="text-[#6B7280]" />
            </div>
            <div className="space-y-3">
              {departures.map((dep) => (
                <div
                  key={dep.id}
                  className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 flex items-center justify-between"
                >
                  <div>
                    <p className="text-[#1C1E1A] font-semibold">{dep.trek}</p>
                    <p className="text-sm text-[#6B7280] flex items-center gap-1">
                      <AccessTime fontSize="small" /> {dep.date}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#2F6F4E]">
                    {dep.seatsLeft} seats left
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
