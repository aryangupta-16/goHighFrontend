'use client'

import { Button } from '@/app/components/ui/Button'
import { CalendarMonth, LocationOn, Schedule } from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

interface DepartureCardProps {
  departure: {
    offeringDateId: string
    trekName: string
    location: string
    departureDate: string
    duration: string
    seatsFilled: number
    maxCapacity: number
  }
}

export function DepartureCard({ departure }: DepartureCardProps) {
  const router = useRouter()
  const {
    offeringDateId,
    trekName,
    location,
    departureDate,
    duration,
    seatsFilled,
    maxCapacity,
  } = departure

  const fillPercentage = (seatsFilled / maxCapacity) * 100

  // Determine status based on fill percentage
  const statusConfig =
    fillPercentage === 100
      ? {
          label: 'Full',
          color: '#DC2626',
          bg: '#FEE2E2',
        }
      : fillPercentage >= 75
        ? {
            label: 'Almost Full',
            color: '#10B981',
            bg: '#D1FAE5',
          }
        : fillPercentage >= 50
          ? {
              label: 'Filling Fast',
              color: '#F59E0B',
              bg: '#FEF3C7',
            }
          : fillPercentage >= 25
            ? {
                label: 'Filling',
                color: '#3B82F6',
                bg: '#DBEAFE',
              }
            : {
                label: 'Available',
                color: '#6B7280',
                bg: '#F3F4F6',
              }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#2F6F4E] transition-all duration-300 hover:shadow-lg"
    >
      {/* Status badge */}
      <div className="absolute top-4 right-4 z-10">
        <div
          className="px-3 py-1 rounded-full text-xs font-semibold"
          style={{
            backgroundColor: statusConfig.bg,
            color: statusConfig.color,
          }}
        >
          {statusConfig.label}
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-[#1C1E1A] pr-24 group-hover:text-[#2F6F4E] transition-colors">
            {trekName}
          </h3>
          <div className="flex items-center gap-2 text-sm text-[#6B7280]">
            <LocationOn className="w-4 h-4" />
            {location}
          </div>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E5E7EB]">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
              <CalendarMonth className="w-3.5 h-3.5" />
              Departure
            </div>
            <p className="text-sm font-semibold text-[#1C1E1A]">
              {new Date(departureDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-[#6B7280]">
              <Schedule className="w-3.5 h-3.5" />
              Duration
            </div>
            <p className="text-sm font-semibold text-[#1C1E1A]">{duration}</p>
          </div>
        </div>

        {/* Seats progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">Seats Filled</span>
            <span className="font-semibold text-[#1C1E1A]">
              {seatsFilled}/{maxCapacity}
            </span>
          </div>
          <div className="relative h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${fillPercentage}%` }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                background:
                  fillPercentage === 100
                    ? 'linear-gradient(to right, #DC2626, #B91C1C)'
                    : fillPercentage >= 75
                      ? 'linear-gradient(to right, #10B981, #059669)'
                      : fillPercentage >= 50
                        ? 'linear-gradient(to right, #F59E0B, #D97706)'
                        : fillPercentage >= 25
                          ? 'linear-gradient(to right, #3B82F6, #2563EB)'
                          : 'linear-gradient(to right, #6B7280, #4B5563)',
              }}
              className="absolute top-0 left-0 h-full rounded-full"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="pt-2">
          <Button
            className="w-full text-sm"
            onClick={() =>
              router.push(`/operator/upcoming-departures/${offeringDateId}`)
            }
          >
            View Details
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
