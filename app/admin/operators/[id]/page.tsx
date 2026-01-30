'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { AdminHeader } from '@/app/components/admin/AdminHeader'
import { Button } from '@/app/components/ui/Button'
import { StatusBadge } from '@/app/components/admin/StatusBadge'
import OperatorContactInfo from '@/app/components/operator/OperatorContactInfo'
import { useUIStore } from '@/app/lib/store'
import { ArrowBack, TrendingUp } from '@mui/icons-material'
import type { OperatorDetailDto } from '@/app/lib/api/types'

export default function AdminOperatorDetailPage() {
  const params = useParams()
  const router = useRouter()
  const operatorId = params.id as string
  const addToast = useUIStore(state => state.addToast)

  const [isLoading, setIsLoading] = useState(true)
  const [operator, setOperator] = useState<OperatorDetailDto | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchOperator = async () => {
      try {
        setIsLoading(true)
        // TODO: Implement actual API call to fetch operator details
        // const response = await fetch(`/api/admin/operators/${operatorId}`)
        // const data = await response.json()
        // setOperator(data)

        // For now, using mock data pattern
        addToast({
          message: 'Operator detail loading - API integration needed',
          variant: 'info',
        })
        setIsLoading(false)
      } catch (err: any) {
        console.error('Error fetching operator:', err)
        setError(err.message || 'Failed to load operator')
        setIsLoading(false)
      }
    }

    if (operatorId) {
      fetchOperator()
    }
  }, [operatorId, addToast])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <AdminHeader title="Loading..." subtitle="Operator Details" />
        <div className="rounded-lg bg-white p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280] mt-4">Loading operator details...</p>
        </div>
      </div>
    )
  }

  if (error || !operator) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-[#F0F0F0] rounded-lg transition-colors"
          >
            <ArrowBack className="h-5 w-5 text-[#1C1E1A]" />
          </button>
          <AdminHeader
            title="Error"
            subtitle="Could not load operator details"
          />
        </div>
        <div className="rounded-lg bg-[#FEE2E2] p-6 text-[#DC2626]">
          {error || 'Operator not found'}
        </div>
        <Button onClick={() => router.back()} variant="outline">
          Back to Operators
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with back button */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-[#F0F0F0] rounded-lg transition-colors"
        >
          <ArrowBack className="h-5 w-5 text-[#1C1E1A]" />
        </button>
        <div>
          <h1 className="text-4xl font-bold text-[#1C1E1A]">
            {operator.operatorName}
          </h1>
          <p className="text-[#6B7280] mt-2">
            Operator ID: {operator.id}
          </p>
        </div>
      </div>

      {/* Status and Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <p className="text-sm font-medium text-[#6B7280] mb-2">Status</p>
          <StatusBadge status={operator.status as any} />
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <p className="text-sm font-medium text-[#6B7280] mb-2">Rating</p>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#F59E0B]" />
            <span className="text-2xl font-bold text-[#1C1E1A]">
              {operator.averageRating?.toFixed(1) || 'N/A'}
            </span>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <p className="text-sm font-medium text-[#6B7280] mb-2">
            Operating Region
          </p>
          <p className="text-lg font-semibold text-[#1C1E1A]">
            {operator.operatingRegion}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <p className="text-sm font-medium text-[#6B7280] mb-2">Primary POC</p>
          <p className="text-lg font-semibold text-[#1C1E1A]">
            {operator.primaryPoc}
          </p>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-2xl p-8 shadow-md">
        <h2 className="text-2xl font-bold text-[#1C1E1A] mb-6">
          Contact Information
        </h2>
        <OperatorContactInfo
          email={operator.email}
          phoneNumbers={operator.phoneNumbers}
          website={operator.website}
          instagram={operator.instagram}
          showLabel={true}
        />
      </div>

      {/* Verification Notes (if available) */}
      {/* Notes field to be implemented when API support is available */}

      {/* Action Buttons */}
      <div className="flex gap-4">
        {operator.status === 'pending' && (
          <>
            <Button
              variant="primary"
              className="bg-[#2F6F4E] hover:bg-[#1F5139]"
              onClick={() => {
                // TODO: Implement approve functionality
                addToast({
                  message: 'Approve functionality - API integration needed',
                  variant: 'info',
                })
              }}
            >
              Approve Operator
            </Button>
            <Button
              variant="secondary"
              className="text-[#DC2626]"
              onClick={() => {
                // TODO: Implement reject functionality
                addToast({
                  message: 'Reject functionality - API integration needed',
                  variant: 'info',
                })
              }}
            >
              Reject Application
            </Button>
          </>
        )}
        <Button variant="outline" onClick={() => router.back()}>
          Back to List
        </Button>
      </div>
    </div>
  )
}
