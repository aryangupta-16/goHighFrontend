'use client'

import { DepartureCard } from '@/app/components/operator/DepartureCard'
import { Button } from '@/app/components/ui/Button'
import { offeringService } from '@/app/lib/api/services/offering.service'
import { OperatorOnboardingGuard } from '@/app/lib/guards'
import { useOperatorUpcomingTreks } from '@/app/lib/hooks/operators/useOperators'
import { useUIStore } from '@/app/lib/store'
import { trackUpcomingDeparturesViewed } from '@/app/lib/utils/analytics'
import {
  ArrowBack,
  CalendarMonth,
  FileDownload,
  PictureAsPdf,
} from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function UpcomingTreksPage() {
  return (
    <OperatorOnboardingGuard>
      <UpcomingTreksContent />
    </OperatorOnboardingGuard>
  )
}

function UpcomingTreksContent() {
  const router = useRouter()
  const addToast = useUIStore(state => state.addToast)
  const {
    data: upcomingTreksData,
    isLoading: treksLoading,
    error: treksError,
  } = useOperatorUpcomingTreks()

  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false)
  const [isDownloadingExcel, setIsDownloadingExcel] = useState(false)

  // Track upcoming departures viewed
  useEffect(() => {
    trackUpcomingDeparturesViewed()
  }, [])

  const upcomingDepartures = upcomingTreksData?.upcomingTreks || []

  const handleDownloadPdf = async () => {
    try {
      setIsDownloadingPdf(true)
      const { blob, filename } =
        await offeringService.downloadAllDeparturesPdf()

      // Create download link
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      addToast({
        message: 'PDF downloaded successfully',
        variant: 'success',
      })
    } catch (error) {
      console.error('Error downloading PDF:', error)
      addToast({
        message: 'Failed to download PDF',
        variant: 'error',
      })
    } finally {
      setIsDownloadingPdf(false)
    }
  }

  const handleDownloadExcel = async () => {
    try {
      setIsDownloadingExcel(true)
      const { blob, filename } =
        await offeringService.downloadAllDeparturesExcel()

      // Create download link
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)

      addToast({
        message: 'Excel file downloaded successfully',
        variant: 'success',
      })
    } catch (error) {
      console.error('Error downloading Excel:', error)
      addToast({
        message: 'Failed to download Excel file',
        variant: 'error',
      })
    } finally {
      setIsDownloadingExcel(false)
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#F7F8F5] via-white to-[#E6F2EC] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="mb-4"
          >
            <ArrowBack className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-[#2F6F4E]" />
                <p className="text-sm font-semibold text-[#2F6F4E]">
                  Upcoming Treks
                </p>
              </div>
              <h1 className="text-4xl font-bold text-[#1C1E1A]">
                All Upcoming Departures
              </h1>
              <p className="text-[#6B7280] mt-1">
                {treksLoading
                  ? 'Loading...'
                  : `${upcomingDepartures.length} scheduled departures`}
              </p>
            </div>

            {/* Download Buttons */}
            {!treksLoading && upcomingDepartures.length > 0 && (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handleDownloadPdf}
                  disabled={isDownloadingPdf}
                  className="flex items-center gap-2"
                >
                  <PictureAsPdf className="w-4 h-4" />
                  {isDownloadingPdf ? 'Downloading...' : 'Download PDF'}
                </Button>
                <Button
                  variant="primary"
                  onClick={handleDownloadExcel}
                  disabled={isDownloadingExcel}
                  className="flex items-center gap-2"
                >
                  <FileDownload className="w-4 h-4" />
                  {isDownloadingExcel ? 'Downloading...' : 'Download Excel'}
                </Button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {treksLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div
                  key={i}
                  className="rounded-2xl bg-white border border-[#E5E7EB] p-6 h-64 animate-pulse"
                >
                  <div className="space-y-4">
                    <div className="h-6 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                    <div className="h-20 bg-gray-200 rounded" />
                    <div className="h-2 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : treksError ? (
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-12 text-center">
              <p className="text-[#DC2626] mb-2">
                Failed to load upcoming treks
              </p>
              <p className="text-sm text-[#6B7280]">
                {treksError instanceof Error
                  ? treksError.message
                  : 'Unknown error occurred'}
              </p>
            </div>
          ) : upcomingDepartures.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-br from-[#2F6F4E]/10 to-[#2F6F4E]/5 mb-4">
                <CalendarMonth className="w-8 h-8 text-[#2F6F4E]" />
              </div>
              <h3 className="text-lg font-bold text-[#1C1E1A] mb-2">
                No Upcoming Departures
              </h3>
              <p className="text-[#6B7280] max-w-md mx-auto">
                You don't have any scheduled departures at the moment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {upcomingDepartures.map((departure, index) => (
                <motion.div
                  key={departure.offeringDateId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <DepartureCard departure={departure} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
