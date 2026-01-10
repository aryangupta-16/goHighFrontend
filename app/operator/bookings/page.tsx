"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/app/components/ui/Button";
import { DataTable, DataTableColumn } from "@/app/components/ui/Table";
import { bookingsData, Booking } from "@/app/data/bookings";

export default function BookingsPage() {
  const router = useRouter();

  const bookingColumns: DataTableColumn<Booking>[] = useMemo(
    () => [
      { id: "id", label: "Booking ID" },
      { id: "trekName", label: "Trek Name" },
      { id: "travelerName", label: "Traveler Name" },
      { id: "bookingDate", label: "Booking Date" },
      { id: "departureDate", label: "Departure Date" },
      {
        id: "headcount",
        label: "Headcount",
        align: "center",
      },
      {
        id: "totalAmount",
        label: "Amount",
        render: (row) => (
          <span className="font-semibold text-[#2F6F4E]">
            ₹{row.totalAmount.toLocaleString()}
          </span>
        ),
      },
      {
        id: "status",
        label: "Status",
        render: (row) => (
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
              row.status === "confirmed"
                ? "bg-[#E6F2EC] text-[#2F6F4E]"
                : row.status === "pending"
                ? "bg-[#FFF7ED] text-[#B45309]"
                : "bg-[#FEE2E2] text-[#DC2626]"
            }`}
          >
            {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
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
              className="px-3 py-1 text-sm"
              onClick={() => router.push(`/operator/bookings/${row.id}`)}
            >
              View
            </Button>
          </div>
        ),
      },
    ],
    [router]
  );

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
              Bookings Management
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
              Your Bookings
            </h1>
            <p className="text-[#6B7280] mt-1">
              Track and manage all your trek bookings.
            </p>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-[#1C1E1A]">All Bookings</h3>
          <DataTable
            columns={bookingColumns}
            rows={bookingsData}
            paginated
            rowsPerPageOptions={[5, 10, 25]}
            initialRowsPerPage={10}
            emptyMessage="No bookings yet"
          />
        </div>
      </div>
    </div>
  );
}
