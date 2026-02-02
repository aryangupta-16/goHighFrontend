'use client'

import { OperatorOnboardingGuard } from '@/app/lib/guards'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import { Payout, payoutsData } from '@/app/data/payouts'
import {
  AccessTime,
  AttachMoney,
  CheckCircle,
  ErrorOutline,
  TrendingUp,
} from '@mui/icons-material'
import { useMemo } from 'react'

export default function PayoutsPage() {
  return (
    <OperatorOnboardingGuard>
      <PayoutsContent />
    </OperatorOnboardingGuard>
  )
}

function PayoutsContent() {
  const totalRevenue = payoutsData.reduce((sum, p) => sum + p.amount, 0)
  const processedAmount = payoutsData
    .filter(p => p.status === 'processed')
    .reduce((sum, p) => sum + p.amount, 0)
  const pendingAmount = payoutsData
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0)

  const payoutColumns: DataTableColumn<Payout>[] = useMemo(
    () => [
      { id: 'id', label: 'Payout ID' },
      {
        id: 'periodStart',
        label: 'Period',
        render: row => (
          <span className="text-sm text-[#1C1E1A]">
            {row.periodStart} - {row.periodEnd}
          </span>
        ),
      },
      { id: 'bookings', label: 'Bookings', align: 'center' },
      {
        id: 'amount',
        label: 'Amount',
        render: row => (
          <span className="font-semibold text-[#2F6F4E]">
            ₹{row.amount.toLocaleString()}
          </span>
        ),
      },
      {
        id: 'status',
        label: 'Status',
        render: row => (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
              row.status === 'processed'
                ? 'bg-[#E6F2EC] text-[#2F6F4E]'
                : row.status === 'pending'
                  ? 'bg-[#FFF7ED] text-[#B45309]'
                  : row.status === 'cancelled'
                    ? 'bg-[#F3F4F6] text-[#374151]'
                    : 'bg-[#FEE2E2] text-[#DC2626]'
            }`}
          >
            {row.status === 'processed' && <CheckCircle className="w-4 h-4" />}
            {row.status === 'pending' && <AccessTime className="w-4 h-4" />}
            {row.status === 'failed' && <ErrorOutline className="w-4 h-4" />}
            {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
          </span>
        ),
      },
      { id: 'date', label: 'Date' },
      { id: 'bankAccount', label: 'Bank Account' },
    ],
    [],
  )

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-[#2F6F4E] flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
            Payouts & Revenue
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1E1A] mt-1">
            Payout History
          </h1>
          <p className="text-[#6B7280] mt-1">
            Track your earnings and payout status.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-[#6B7280] font-medium">
                Total Revenue
              </p>
              <AttachMoney className="text-[#2F6F4E]" />
            </div>
            <div className="text-3xl font-bold text-[#1C1E1A]">
              ₹{totalRevenue.toLocaleString()}
            </div>
            <p className="text-sm text-[#2F6F4E] mt-2">
              {payoutsData.length} payouts
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-[#6B7280] font-medium">Processed</p>
              <CheckCircle className="text-[#2F6F4E]" />
            </div>
            <div className="text-3xl font-bold text-[#1C1E1A]">
              ₹{processedAmount.toLocaleString()}
            </div>
            <p className="text-sm text-[#2F6F4E] mt-2">
              {payoutsData.filter(p => p.status === 'processed').length}{' '}
              completed
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-[#6B7280] font-medium">Pending</p>
              <AccessTime className="text-[#FFA500]" />
            </div>
            <div className="text-3xl font-bold text-[#1C1E1A]">
              ₹{pendingAmount.toLocaleString()}
            </div>
            <p className="text-sm text-[#FFA500] mt-2">
              {payoutsData.filter(p => p.status === 'pending').length} in
              progress
            </p>
          </div>
        </div>

        {/* Average & Trend */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="text-[#2F6F4E]" />
              <p className="text-sm text-[#6B7280] font-medium">
                Average Payout
              </p>
            </div>
            <div className="text-3xl font-bold text-[#1C1E1A]">
              ₹{Math.round(totalRevenue / payoutsData.length).toLocaleString()}
            </div>
            <p className="text-sm text-[#6B7280] mt-2">Per payout cycle</p>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <AttachMoney className="text-[#2F6F4E]" />
              <p className="text-sm text-[#6B7280] font-medium">
                Total Bookings
              </p>
            </div>
            <div className="text-3xl font-bold text-[#1C1E1A]">
              {payoutsData.reduce((sum, p) => sum + p.bookings, 0)}
            </div>
            <p className="text-sm text-[#6B7280] mt-2">Across all payouts</p>
          </div>
        </div>

        {/* Payouts Table */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-[#1C1E1A]">Payout History</h3>
          <DataTable
            columns={payoutColumns}
            rows={payoutsData}
            paginated
            rowsPerPageOptions={[5, 10, 25]}
            initialRowsPerPage={10}
            emptyMessage="No payouts found"
          />
        </div>

        {/* Info Section */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
          <h3 className="text-lg font-bold text-[#1C1E1A] mb-3">
            Payout Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#6B7280]">
            <div>
              <p className="font-semibold text-[#1C1E1A] mb-1">
                Payout Frequency
              </p>
              <p>Monthly on the 5th of each month</p>
            </div>
            <div>
              <p className="font-semibold text-[#1C1E1A] mb-1">Payout Method</p>
              <p>Bank Transfer</p>
            </div>
            <div>
              <p className="font-semibold text-[#1C1E1A] mb-1">
                Processing Time
              </p>
              <p>2-3 business days after processing</p>
            </div>
            <div>
              <p className="font-semibold text-[#1C1E1A] mb-1">Commission</p>
              <p>Variable based on trek tier</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
