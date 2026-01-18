'use client';

import React, { useState } from 'react';
import { AdminHeader } from '@/app/components/admin/AdminHeader';
import { Input } from '@/app/components/ui/Input';
import { Select } from '@/app/components/ui/Select';
import { DataTable, DataTableColumn } from '@/app/components/ui/Table';
import { StatusBadge } from '@/app/components/admin/StatusBadge';
import { useAdminBookings, useUpdateBookingStatus } from '@/app/lib/hooks';
import type { BookingItem } from '@/app/lib/api/types';
import { Visibility } from '@mui/icons-material';
import { Button } from '@/app/components/ui/Button';

export default function AdminBookingsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string>('');

  const { data: bookingsData, isLoading, error } = useAdminBookings({
    page,
    limit,
    status: (status as any) || undefined,
  });

  const columns: DataTableColumn<BookingItem>[] = [
    {
      id: 'bookingNumber',
      label: 'Booking',
      render: (booking) => (
        <div>
          <p className="font-medium text-[#1C1E1A]">{booking.bookingNumber}</p>
          <p className="text-sm text-[#6B7280]">{booking.trekTitle}</p>
        </div>
      ),
    },
    {
      id: 'travelerName',
      label: 'Traveler',
      render: (booking) => (
        <div className="text-sm">
          <p className="font-medium text-[#1C1E1A]">{booking.travelerName}</p>
          <p className="text-[#6B7280]">{booking.headcount} person(s)</p>
        </div>
      ),
    },
    {
      id: 'departureDate',
      label: 'Departure',
      render: (booking) => (
        <span className="text-sm text-[#6B7280]">
          {new Date(booking.departureDate).toLocaleDateString()}
        </span>
      ),
    },
    {
      id: 'amount',
      label: 'Amount',
      render: (booking) => (
        <span className="font-medium text-[#1C1E1A]">₹{booking.amount ? booking.amount.toLocaleString() : '0'}</span>
      ),
    },
    {
      id: 'status',
      label: 'Status',
      render: (booking) => <StatusBadge status={booking.status as any} />,
    },
    {
      id: 'actions',
      label: 'Actions',
      render: (booking) => (
        <Button variant="secondary" className="gap-2 text-xs">
          <Visibility className="h-4 w-4" />
          View
        </Button>
      ),
    },
  ];

  if (error) {
    return (
      <div className="space-y-6">
        <AdminHeader title="Bookings" subtitle="Manage all bookings" />
        <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
          Failed to load bookings. Please try again.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminHeader title="Bookings" subtitle="View and manage all trek bookings" />

      {/* Filters */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Input
            label="Search"
            placeholder="Booking number or traveler name"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <Select
            label="Status"
            value={status}
            onChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'pending', label: 'Pending' },
              { value: 'confirmed', label: 'Confirmed' },
              { value: 'completed', label: 'Completed' },
              { value: 'cancelled', label: 'Cancelled' },
            ]}
          />
          <Select
            label="Per Page"
            value={limit.toString()}
            onChange={(value) => {
              setLimit(parseInt(value));
              setPage(1);
            }}
            options={[
              { value: '10', label: '10' },
              { value: '25', label: '25' },
              { value: '50', label: '50' },
            ]}
          />
        </div>
      </div>

      {/* Bookings Table */}
      <div className="rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
        <DataTable
          columns={columns}
          rows={bookingsData?.data || []}
          paginated={true}
          initialRowsPerPage={limit}
        />
      </div>
    </div>
  );
}
