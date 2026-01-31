'use client'

import { Input } from '@/app/components/ui/Input'
import { Select } from '@/app/components/ui/Select'
import type { OfferingResponseDto } from '@/app/lib/api/types'
import { Close } from '@mui/icons-material'
import { useMemo } from 'react'

export interface BookingsFilterState {
  search: string
  trekId: string
  startDate: string
  endDate: string
}

interface BookingsFiltersProps {
  filters: BookingsFilterState
  onFiltersChange: (filters: BookingsFilterState) => void
  offerings: OfferingResponseDto[]
  isLoadingOfferings: boolean
}

export function BookingsFilters({
  filters,
  onFiltersChange,
  offerings,
}: BookingsFiltersProps) {
  // Create trek options from offerings
  const trekOptions = useMemo(() => {
    return offerings
      .filter(offering => offering.trekId && offering.trekTitle)
      .map(offering => ({
        value: offering.trekId,
        label: offering.trekTitle,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }, [offerings])

  const handleSearchChange = (value: string) => {
    onFiltersChange({
      ...filters,
      search: value,
    })
  }

  const handleTrekChange = (value: string) => {
    onFiltersChange({
      ...filters,
      trekId: value,
    })
  }

  const handleStartDateChange = (value: string) => {
    onFiltersChange({
      ...filters,
      startDate: value,
    })
  }

  const handleEndDateChange = (value: string) => {
    onFiltersChange({
      ...filters,
      endDate: value,
    })
  }

  const handleReset = () => {
    onFiltersChange({
      search: '',
      trekId: '',
      startDate: '',
      endDate: '',
    })
  }

  const hasActiveFilters =
    filters.search || filters.trekId || filters.startDate || filters.endDate

  return (
    <div className="flex flex-wrap items-center gap-6">
      {/* Search Input */}
      <div className="flex-1 min-w-[250px]">
        <Input
          placeholder="Search by traveller or trek name..."
          value={filters.search}
          onChange={e => handleSearchChange(e.target.value)}
          className="w-full h-13"
        />
      </div>
      {/* Trek Filter */}
      <div className="min-w-[180px]">
        <Select
          label=""
          value={filters.trekId}
          onChange={handleTrekChange}
          options={[{ value: '', label: 'All treks' }, ...trekOptions]}
          disabled={trekOptions.length === 0}
        />
      </div>
      {/* Start Date Filter */}
      <div className="gap-2 flex items-center">
        <input
          type="date"
          value={filters.startDate}
          onChange={e => handleStartDateChange(e.target.value)}
          className="h-13 px-3 border border-[#E5E7EB] rounded-lg text-sm text-[#1C1E1A] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent transition"
          title="Start Date"
        />
        to
        {/* End Date Filter */}
        <input
          type="date"
          value={filters.endDate}
          onChange={e => handleEndDateChange(e.target.value)}
          className="h-13 px-3 border border-[#E5E7EB] rounded-lg text-sm text-[#1C1E1A] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2F6F4E] focus:border-transparent transition"
          title="End Date"
        />
      </div>
      {/* Reset Button */}
      {hasActiveFilters && (
        <button
          onClick={handleReset}
          className="h-10 flex items-center justify-center gap-2 px-4 text-sm font-medium text-[#6B7280] hover:text-[#1C1E1A] hover:bg-[#F3F4F6] rounded-lg transition whitespace-nowrap"
        >
          <Close className="w-4 h-4" />
          Clear
        </button>
      )}
    </div>
  )
}
