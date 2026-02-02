'use client'

import { OperatorOnboardingGuard } from '@/app/lib/guards'
import { AddLeadModal } from '@/app/components/operator/AddLeadModal'
import { LeadFilters } from '@/app/components/operator/leads/LeadFilters'
import { LeadsHeader } from '@/app/components/operator/leads/LeadsHeader'
import { useLeadTableColumns } from '@/app/components/operator/leads/useLeadTableColumns'
import { EmptyState } from '@/app/components/ui/EmptyState'
import { DataTable } from '@/app/components/ui/Table'
import { Toast } from '@/app/components/ui/Toast'
import type {
  LeadResponseDto,
  LeadSource,
  LeadStatus,
} from '@/app/lib/api/types'
import { useLeads, useTodayFollowUps, useTreks } from '@/app/lib/hooks'
import { motion } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useMemo, useState, useEffect } from 'react'
import { trackLeadsViewed } from '@/app/lib/utils/analytics'

function LeadsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [toast, setToast] = useState<{
    message: string
    variant: 'success' | 'error'
  } | null>(null)

  // Track leads viewed
  useEffect(() => {
    trackLeadsViewed()
  }, [])

  // Filters from URL
  const status = (searchParams.get('status') as LeadStatus) || undefined
  const trekId = searchParams.get('trekId') || undefined
  const source = (searchParams.get('source') as LeadSource) || undefined
  const followUpDate = searchParams.get('followUpDate') || undefined

  // Fetch data
  const {
    data: leads,
    isLoading,
    error,
  } = useLeads({ status, trekId, source, followUpDate })
  const { data: todayFollowUps } = useTodayFollowUps()
  const { data: treks = [] } = useTreks()

  // Ensure leads is always an array
  const leadsArray = Array.isArray(leads) ? leads : []

  const trekOptions = useMemo(
    () => [
      { value: '', label: 'All Treks' },
      ...treks.map(trek => ({ value: trek.id, label: trek.title })),
    ],
    [treks],
  )

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      router.push(`/operator/leads?${params.toString()}`)
    },
    [router, searchParams],
  )

  const handleCopy = useCallback((text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setToast({ message: `${label} copied to clipboard`, variant: 'success' })
  }, [])

  const handleViewLead = useCallback(
    (leadId: string) => {
      router.push(`/operator/leads/${leadId}`)
    },
    [router],
  )

  const handleShowTodayFollowUps = useCallback(() => {
    const today = new Date().toISOString().split('T')[0]
    updateFilter('followUpDate', today)
  }, [updateFilter])

  const columns = useLeadTableColumns({
    onCopy: handleCopy,
    onViewLead: handleViewLead,
  })

  if (error) {
    return (
      <div className="min-h-screen bg-[#F7F8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="rounded-lg bg-[#FEE2E2] p-4 text-[#DC2626]">
            Failed to load leads. Please try again.
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <LeadsHeader
          todayFollowUpsCount={todayFollowUps?.count}
          onShowTodayFollowUps={handleShowTodayFollowUps}
          onAddLead={() => setIsAddModalOpen(true)}
        />

        {/* Today's Follow-ups */}
        {todayFollowUps && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#1C1E1A]">
                Follow-ups Today ({todayFollowUps.count})
              </h2>
            </div>
            {todayFollowUps.count > 0 ? (
              <DataTable
                columns={columns}
                rows={todayFollowUps.data}
                onRowClick={(row: LeadResponseDto) => handleViewLead(row.id)}
                getRowId={(row: LeadResponseDto) => row.id}
                dense
              />
            ) : (
              <div className="text-center py-8">
                <p className="text-[#2F6F4E] font-semibold text-lg">
                  ✓ You're all caught up!
                </p>
                <p className="text-[#6B7280] text-sm mt-2">
                  No follow-ups scheduled for today
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <LeadFilters
            status={status}
            trekId={trekId}
            source={source}
            followUpDate={followUpDate}
            trekOptions={trekOptions}
            onFilterChange={updateFilter}
          />
        </motion.div>

        {/* Table */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-[#6B7280]">Loading leads...</div>
          </div>
        ) : leadsArray.length === 0 ? (
          <EmptyState
            title="No leads found"
            description="Get started by adding your first lead"
            actionLabel="Add Lead"
            onAction={() => setIsAddModalOpen(true)}
          />
        ) : (
          <DataTable
            columns={columns}
            rows={leadsArray}
            onRowClick={(row: LeadResponseDto) => handleViewLead(row.id)}
            getRowId={(row: LeadResponseDto) => row.id}
          />
        )}
      </div>

      <AddLeadModal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={() => {
          setToast({ message: 'Lead added successfully', variant: 'success' })
        }}
      />

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

export default function LeadsPage() {
  return (
    <OperatorOnboardingGuard>
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
            <p className="text-[#6B7280]">Loading leads...</p>
          </div>
        }
      >
        <LeadsContent />
      </Suspense>
    </OperatorOnboardingGuard>
  )
}
