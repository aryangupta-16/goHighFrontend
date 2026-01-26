'use client'

import React from 'react'
import { AdminHeader } from '@/app/components/admin/AdminHeader'
import { DashboardMetrics } from '@/app/components/admin/DashboardMetrics'
import { PendingApprovals } from '@/app/components/admin/PendingApprovals'

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <AdminHeader
        title="Admin Dashboard"
        subtitle="Manage platform users, operators, treks, and bookings"
      />

      {/* Dashboard Metrics Grid */}
      <section>
        <DashboardMetrics />
      </section>

      {/* Pending Approvals Widget */}
      <section className="max-w-2xl">
        <h2 className="mb-4 text-xl font-bold text-[#1C1E1A]">Quick Actions</h2>
        <PendingApprovals />
      </section>

      {/* Coming Soon Notice */}
      <section className="rounded-lg border border-[#E5E7EB] bg-white p-8 text-center">
        <p className="text-sm text-[#6B7280]">
          Navigate using the sidebar menu to manage users, operators, treks,
          offerings, bookings, reviews, and payouts.
        </p>
      </section>
    </div>
  )
}
