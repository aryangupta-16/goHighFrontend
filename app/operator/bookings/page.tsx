"use client";

import { useMemo, useState } from "react";
import { Tabs, Tab, Box } from "@mui/material";
import { Button } from "@/app/components/ui/Button";
import { DataTable, DataTableColumn } from "@/app/components/ui/Table";
import { ConfirmModal } from "@/app/components/common/ConfirmModal";
import {
  useOperatorBookings,
  useConfirmBooking,
  useCancelBooking,
} from "@/app/lib/hooks/bookings/useBookings";
import type { BookingResponseDto } from "@/app/lib/api/types";

type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export default function BookingsPage() {
  const [statusFilter, setStatusFilter] = useState<BookingStatus | undefined>(
    undefined
  );
  const [pendingAction, setPendingAction] = useState<{
    action: "confirm" | "cancel";
    booking: BookingResponseDto;
  } | null>(null);

  const { data: bookings = [], isLoading, error } = useOperatorBookings(statusFilter);
  const confirmBooking = useConfirmBooking();
  const cancelBooking = useCancelBooking();

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    const filters: (BookingStatus | undefined)[] = [
      undefined,
      "pending",
      "confirmed",
      "completed",
      "cancelled",
    ];
    setStatusFilter(filters[newValue]);
  };

  const handleConfirmAction = async () => {
    if (!pendingAction) return;

    try {
      if (pendingAction.action === "confirm") {
        await confirmBooking.mutateAsync(pendingAction.booking.id);
      } else {
        await cancelBooking.mutateAsync(pendingAction.booking.id);
      }
      setPendingAction(null);
    } catch (error) {
      console.error("Failed to update booking:", error);
    }
  };

  const getStatusValue = (): number => {
    if (!statusFilter) return 0;
    const statuses: BookingStatus[] = ["pending", "confirmed", "completed", "cancelled"];
    return statuses.indexOf(statusFilter) + 1;
  };

  const bookingColumns: DataTableColumn<BookingResponseDto>[] = useMemo(
    () => [
      {
        id: "bookingNumber",
        label: "Booking ID",
        render: (row) => <span className="text-sm">#{row.bookingNumber}</span>,
      },
      {
        id: "trekTitle",
        label: "Trek Name",
        render: (row) => <span className="font-medium">{row.trekTitle}</span>,
      },
      {
        id: "travellerName",
        label: "Traveller Name",
        render: (row) => <span>{row.travellerName}</span>,
      },
      {
        id: "departureDate",
        label: "Departure Date",
        render: (row) =>
          row.departureDate
            ? new Date(row.departureDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "N/A",
      },
      {
        id: "headcount",
        label: "Headcount",
        align: "center",
      },
      {
        id: "headcount",
        label: "Travelers",
        render: (row) => (
          <span className="font-semibold text-[#2F6F4E]">{row.headcount}</span>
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
                : row.status === "completed"
                ? "bg-[#E0E7FF] text-[#4338CA]"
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
            {row.status === "pending" && (
              <>
                <Button
                  variant="secondary"
                  className="px-3 py-1 text-sm"
                  onClick={() =>
                    setPendingAction({ action: "confirm", booking: row })
                  }
                  disabled={confirmBooking.isPending}
                >
                  Confirm
                </Button>
                <Button
                  variant="outline"
                  className="px-3 py-1 text-sm"
                  onClick={() =>
                    setPendingAction({ action: "cancel", booking: row })
                  }
                  disabled={cancelBooking.isPending}
                >
                  Decline
                </Button>
              </>
            )}
            {row.status === "confirmed" && (
              <Button
                variant="outline"
                className="px-3 py-1 text-sm"
                onClick={() =>
                  setPendingAction({ action: "cancel", booking: row })
                }
                disabled={cancelBooking.isPending}
              >
                Cancel
              </Button>
            )}
          </div>
        ),
      },
    ],
    [confirmBooking.isPending, cancelBooking.isPending]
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

        {/* Status Tabs */}
        <Box className="rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
          <Tabs
            value={getStatusValue()}
            onChange={handleTabChange}
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: 500,
                fontSize: "0.875rem",
                color: "#6B7280",
              },
              "& .Mui-selected": {
                color: "#2F6F4E !important",
              },
              "& .MuiTabs-indicator": {
                backgroundColor: "#2F6F4E",
              },
            }}
          >
            <Tab label="All" />
            <Tab label="Pending" />
            <Tab label="Confirmed" />
            <Tab label="Completed" />
            <Tab label="Cancelled" />
          </Tabs>
        </Box>

        {/* Bookings Table */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm space-y-4">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
              <p className="text-[#6B7280] mt-4">Loading bookings...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-lg text-[#DC2626]">Failed to load bookings</p>
              <p className="text-sm text-[#6B7280] mt-2">
                {error instanceof Error ? error.message : "Please try again later"}
              </p>
              <Button className="mt-4" onClick={() => window.location.reload()}>
                Retry
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#1C1E1A]">
                  {statusFilter
                    ? `${statusFilter.charAt(0).toUpperCase()}${statusFilter.slice(1)} Bookings`
                    : "All Bookings"}
                </h3>
                <span className="text-sm text-[#6B7280]">
                  {bookings.length} {bookings.length === 1 ? "booking" : "bookings"}
                </span>
              </div>
              <DataTable
                columns={bookingColumns}
                rows={bookings}
                paginated
                rowsPerPageOptions={[5, 10, 25]}
                initialRowsPerPage={10}
                emptyMessage="No bookings found"
              />
            </>
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(pendingAction)}
        title={
          pendingAction?.action === "confirm"
            ? "Confirm Booking?"
            : "Cancel Booking?"
        }
        description={
          pendingAction
            ? `Are you sure you want to ${pendingAction.action} booking #${pendingAction.booking.bookingNumber} for ${pendingAction.booking.travellerName}?`
            : ""
        }
        confirmLabel={
          pendingAction?.action === "confirm" ? "Confirm" : "Cancel Booking"
        }
        cancelLabel="Go Back"
        onConfirm={handleConfirmAction}
        onClose={() => setPendingAction(null)}
      />
    </div>
  );
}
