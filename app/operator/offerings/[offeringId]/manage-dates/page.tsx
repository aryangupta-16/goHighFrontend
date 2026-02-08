'use client'

import { Button } from '@/app/components/ui/Button'
import { Input } from '@/app/components/ui/Input'
import { DataTable, DataTableColumn } from '@/app/components/ui/Table'
import type {
  BookingResponseDto,
  OfferingDateResponseDto,
} from '@/app/lib/api/types'
import { useOperatorBookings } from '@/app/lib/hooks/bookings/useBookings'
import {
  useCreateOfferingDate,
  useOffering,
  useOfferingDates,
} from '@/app/lib/hooks/offerings/useOfferings'
import {
  AddRounded,
  ArrowBackRounded,
  ChevronLeftRounded,
  ChevronRightRounded,
  CloseRounded,
  EventAvailableRounded,
  EventBusyRounded,
  GroupRounded,
} from '@mui/icons-material'
import { useParams, useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

type GroupStatus = 'open' | 'full'

interface GroupWithStatus extends OfferingDateResponseDto {
  status: GroupStatus
}

export default function ManageDatesPage() {
  const params = useParams()
  const router = useRouter()
  const offeringId = params.offeringId as string

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [showDateOptionsModal, setShowDateOptionsModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState<GroupWithStatus | null>(null)
  const [selectedDateForOptions, setSelectedDateForOptions] = useState<
    string | null
  >(null)

  // Calendar state
  const [currentMonth, setCurrentMonth] = useState(new Date())

  // Form state for add modal
  const [newDate, setNewDate] = useState({
    departureDate: '',
    totalSeats: '',
  })
  const [formError, setFormError] = useState('')

  // Fetch data
  const { data: offering, isLoading: offeringLoading } = useOffering(offeringId)
  const { data: dates = [], isLoading: datesLoading } =
    useOfferingDates(offeringId)
  const { data: allBookings = [] } = useOperatorBookings()
  const createDate = useCreateOfferingDate()

  // Transform dates with status
  const groupsWithStatus: GroupWithStatus[] = useMemo(() => {
    console.log(dates, 'upcoming dates')
    return dates.map(date => {
      const status: GroupStatus = date.availableSeats === 0 ? 'full' : 'open'
      return { ...date, status }
    })
  }, [dates])

  // Get bookings for selected date

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    return { daysInMonth, startingDayOfWeek, year, month }
  }

  const isDateMarked = (day: number) => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const targetDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    return groupsWithStatus.some(
      group => group.departureDate.split('T')[0] === targetDate,
    )
  }

  const getDateStatus = (day: number): GroupStatus | null => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const targetDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    const group = groupsWithStatus.find(
      g => g.departureDate.split('T')[0] === targetDate,
    )
    return group?.status || null
  }

  const getDateGroup = (day: number): GroupWithStatus | null => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const targetDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    return (
      groupsWithStatus.find(
        g => g.departureDate.split('T')[0] === targetDate,
      ) || null
    )
  }

  const handleAddDate = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')

    if (!newDate.departureDate) {
      setFormError('Departure date is required')
      return
    }

    const seats = Number(newDate.totalSeats)
    if (!newDate.totalSeats || seats <= 0) {
      setFormError('Total seats must be greater than 0')
      return
    }

    const selectedDate = new Date(newDate.departureDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (selectedDate < today) {
      setFormError('Departure date cannot be in the past')
      return
    }

    try {
      await createDate.mutateAsync({
        offeringId,
        departureDate: newDate.departureDate,
        totalSeats: seats,
      })
      setShowAddModal(false)
      setNewDate({ departureDate: '', totalSeats: '' })
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } }
      setFormError(
        err?.response?.data?.message || 'Failed to add date. Please try again.',
      )
    }
  }

  const handleViewDate = (date: GroupWithStatus) => {
    setSelectedDate(date)
    setShowViewModal(true)
  }

  const handleCalendarDateClick = (day: number) => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const targetDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    const existingDepartures = groupsWithStatus.filter(
      g => g.departureDate.split('T')[0] === targetDate,
    )

    if (existingDepartures.length === 0) {
      // No departures on this date, open add modal with pre-selected date
      setNewDate({
        departureDate: targetDate,
        totalSeats: '',
      })
      setShowAddModal(true)
    } else if (existingDepartures.length === 1) {
      // Single departure exists, show it directly
      handleViewDate(existingDepartures[0])
    } else {
      // Multiple departures on same date, show options modal
      setSelectedDateForOptions(targetDate)
      setShowDateOptionsModal(true)
    }
  }

  // Columns for upcoming dates table
  const dateColumns: DataTableColumn<GroupWithStatus>[] = useMemo(
    () => [
      {
        id: 'departureDate',
        label: 'Departure Date',
        render: row => {
          const date = new Date(row.departureDate)
          return (
            <div>
              <p className="font-semibold text-[#1C1E1A]">
                {date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
              <p className="text-sm text-[#6B7280]">
                {date.toLocaleDateString('en-US', { weekday: 'long' })}
              </p>
            </div>
          )
        },
      },
      {
        id: 'seats',
        label: 'Seats',
        render: row => (
          <div className="flex items-center gap-2">
            <GroupRounded className="text-[#6B7280]" fontSize="small" />
            <div>
              <p className="font-semibold text-[#1C1E1A]">
                {row.availableSeats} / {row.totalSeats}
              </p>
              <p className="text-sm text-[#6B7280]">{row.bookedSeats} booked</p>
            </div>
          </div>
        ),
      },
      {
        id: 'status',
        label: 'Status',
        render: row => {
          const statusConfig = {
            open: {
              bg: 'bg-[#E6F2EC]',
              text: 'text-[#2F6F4E]',
              icon: EventAvailableRounded,
              label: 'Open',
            },
            full: {
              bg: 'bg-[#FEF3C7]',
              text: 'text-[#92400E]',
              icon: EventBusyRounded,
              label: 'Full',
            },
          }
          const config = statusConfig[row.status]
          const Icon = config.icon

          return (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${config.bg} ${config.text}`}
            >
              <Icon fontSize="small" />
              {config.label}
            </span>
          )
        },
      },
      {
        id: 'actions',
        label: 'Actions',
        render: row => (
          <Button
            variant="outline"
            className="px-3 py-1 text-sm"
            onClick={() => handleViewDate(row)}
          >
            View
          </Button>
        ),
      },
    ],
    [],
  )

  // Columns for bookings table in view modal
  const bookingColumns: DataTableColumn<BookingResponseDto>[] = useMemo(
    () => [
      {
        id: 'travellerName',
        label: 'Traveller Name',
        render: row => (
          <div>
            <p className="font-semibold text-[#1C1E1A]">{row.travellerName}</p>
            <p className="text-sm text-[#6B7280]">{row.bookingNumber}</p>
          </div>
        ),
      },
      {
        id: 'contact',
        label: 'Contact',
        render: row => (
          <div>
            <p className="text-sm text-[#1C1E1A]">{row.travellerContact}</p>
            <p className="text-sm text-[#6B7280]">{row.travellerEmail}</p>
          </div>
        ),
      },
      {
        id: 'headcount',
        label: 'Group Size',
        render: row => (
          <div className="flex items-center gap-2">
            <GroupRounded className="text-[#6B7280]" fontSize="small" />
            <span className="font-semibold text-[#1C1E1A]">
              {row.headcount}
            </span>
          </div>
        ),
      },
      {
        id: 'createdAt',
        label: 'Booked On',
        render: row => (
          <div>
            <p className="text-sm text-[#1C1E1A]">
              {new Date(row.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
            <p className="text-xs text-[#6B7280]">
              {new Date(row.createdAt).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        ),
      },
    ],
    [],
  )

  if (offeringLoading || datesLoading) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2F6F4E] mx-auto"></div>
          <p className="text-[#6B7280] mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  if (!offering) {
    return (
      <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-[#DC2626]">Offering not found</p>
          <Button className="mt-4" onClick={() => router.back()}>
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth)

  const sortedGroups = [...groupsWithStatus].sort(
    (a, b) =>
      new Date(a.departureDate).getTime() - new Date(b.departureDate).getTime(),
  )

  return (
    <div className="min-h-screen bg-[#F7F8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              className="px-4 py-2"
              onClick={() => router.back()}
            >
              <ArrowBackRounded className="mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-[#1C1E1A]">
                Manage Dates
              </h1>
              <p className="text-[#6B7280] mt-1">{offering.trekTitle}</p>
            </div>
          </div>
          <Button className="px-6 py-3" onClick={() => setShowAddModal(true)}>
            <AddRounded className="mr-2" />
            Add New Date
          </Button>
        </div>

        {/* Calendar View */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#1C1E1A]">
              {currentMonth.toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="p-2"
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.setMonth(currentMonth.getMonth() - 1),
                    ),
                  )
                }
              >
                <ChevronLeftRounded />
              </Button>
              <Button
                variant="outline"
                className="px-4 py-2"
                onClick={() => setCurrentMonth(new Date())}
              >
                Today
              </Button>
              <Button
                variant="outline"
                className="p-2"
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.setMonth(currentMonth.getMonth() + 1),
                    ),
                  )
                }
              >
                <ChevronRightRounded />
              </Button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div
                key={day}
                className="text-center font-semibold text-[#6B7280] py-2"
              >
                {day}
              </div>
            ))}

            {/* Empty cells before first day */}
            {Array.from({ length: startingDayOfWeek }).map((_, index) => (
              <div key={`empty-${index}`} className="p-2" />
            ))}

            {/* Calendar days */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1
              const isMarked = isDateMarked(day)
              const status = getDateStatus(day)

              return (
                <div
                  key={day}
                  className={`
                    relative p-2 text-center rounded-lg border transition-all
                    ${isMarked ? 'border-[#2F6F4E] bg-[#E6F2EC] cursor-pointer hover:bg-[#D1E7DD]' : 'border-[#E5E7EB] hover:border-[#2F6F4E] cursor-pointer'}
                    ${status === 'full' ? 'bg-[#FEF3C7]' : ''}
                  `}
                  onClick={() => handleCalendarDateClick(day)}
                >
                  <span className="text-sm font-medium text-[#1C1E1A]">
                    {day}
                  </span>
                  {isMarked && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          status === 'full' ? 'bg-[#92400E]' : 'bg-[#2F6F4E]'
                        }`}
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Upcoming Dates List */}
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#1C1E1A] mb-4">
            Upcoming Dates ({sortedGroups.length})
          </h2>
          <DataTable
            columns={dateColumns}
            rows={sortedGroups}
            paginated={false}
            emptyMessage="No dates scheduled yet. Add your first date to start accepting bookings!"
          />
        </div>
      </div>

      {/* Add Date Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#1C1E1A]">Add New Date</h3>
              <button
                onClick={() => {
                  setShowAddModal(false)
                  setNewDate({ departureDate: '', totalSeats: '' })
                  setFormError('')
                }}
                className="text-[#6B7280] hover:text-[#1C1E1A]"
              >
                <CloseRounded />
              </button>
            </div>

            <form onSubmit={handleAddDate} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                  Departure Date *
                </label>
                <Input
                  type="date"
                  value={newDate.departureDate}
                  onChange={e =>
                    setNewDate(prev => ({
                      ...prev,
                      departureDate: e.target.value,
                    }))
                  }
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1C1E1A] mb-2">
                  Total Seats *
                </label>
                <Input
                  type="number"
                  value={newDate.totalSeats}
                  onChange={e =>
                    setNewDate(prev => ({
                      ...prev,
                      totalSeats: e.target.value,
                    }))
                  }
                  placeholder="e.g., 15"
                  required
                  min="1"
                />
              </div>

              {formError && (
                <div className="rounded-lg bg-[#FEE2E2] border border-[#DC2626] p-3">
                  <p className="text-sm text-[#DC2626]">{formError}</p>
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setShowAddModal(false)
                    setNewDate({ departureDate: '', totalSeats: '' })
                    setFormError('')
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={createDate.isPending}
                >
                  {createDate.isPending ? 'Adding...' : 'Add Date'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Date Detail Modal */}
      {showViewModal && selectedDate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full p-6 my-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#1C1E1A]">Date Details</h3>
              <button
                onClick={() => {
                  setShowViewModal(false)
                  setSelectedDate(null)
                }}
                className="text-[#6B7280] hover:text-[#1C1E1A]"
              >
                <CloseRounded />
              </button>
            </div>

            {/* All Departures for this date */}
            {groupsWithStatus
              .filter(
                g =>
                  g.departureDate.split('T')[0] ===
                  selectedDate.departureDate.split('T')[0],
              )
              .map((departure, idx) => {
                const departureBookings = allBookings.filter(
                  booking => booking.offeringDateId === departure.id,
                )

                return (
                  <div
                    key={departure.id}
                    className={idx > 0 ? 'mt-8 pt-8 border-t' : ''}
                  >
                    {/* Date Info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-[#F7F8F5] rounded-xl">
                      <div>
                        <p className="text-sm text-[#6B7280] mb-1">
                          Departure Date
                        </p>
                        <p className="font-semibold text-[#1C1E1A]">
                          {new Date(departure.departureDate).toLocaleDateString(
                            'en-US',
                            {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            },
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-[#6B7280] mb-1">Seats</p>
                        <p className="font-semibold text-[#1C1E1A]">
                          {departure.availableSeats} / {departure.totalSeats}{' '}
                          available
                        </p>
                        <p className="text-sm text-[#6B7280]">
                          {departure.bookedSeats} booked
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-[#6B7280] mb-1">Status</p>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                            departure.status === 'open'
                              ? 'bg-[#E6F2EC] text-[#2F6F4E]'
                              : 'bg-[#FEF3C7] text-[#92400E]'
                          }`}
                        >
                          {departure.status === 'open' ? (
                            <EventAvailableRounded fontSize="small" />
                          ) : (
                            <EventBusyRounded fontSize="small" />
                          )}
                          {departure.status === 'open' ? 'Open' : 'Full'}
                        </span>
                      </div>
                    </div>

                    {/* Bookings List */}
                    <div>
                      <h4 className="text-lg font-bold text-[#1C1E1A] mb-4">
                        Booked Users ({departureBookings.length})
                      </h4>
                      {departureBookings.length > 0 ? (
                        <DataTable
                          columns={bookingColumns}
                          rows={departureBookings}
                          paginated={false}
                          emptyMessage="No bookings yet"
                        />
                      ) : (
                        <div className="text-center py-8 text-[#6B7280]">
                          <p>No bookings for this departure yet</p>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}

            <div className="flex justify-end mt-6">
              <Button
                variant="outline"
                onClick={() => {
                  setShowViewModal(false)
                  setSelectedDate(null)
                }}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Date Options Modal - for dates with multiple departures */}
      {showDateOptionsModal && selectedDateForOptions && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#1C1E1A]">
                {new Date(selectedDateForOptions).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </h3>
              <button
                onClick={() => {
                  setShowDateOptionsModal(false)
                  setSelectedDateForOptions(null)
                }}
                className="text-[#6B7280] hover:text-[#1C1E1A]"
              >
                <CloseRounded />
              </button>
            </div>

            <p className="text-[#6B7280] mb-6">
              This date has multiple departures. What would you like to do?
            </p>

            <div className="space-y-3">
              <Button
                className="w-full justify-center"
                onClick={() => {
                  setNewDate({
                    departureDate: selectedDateForOptions,
                    totalSeats: '',
                  })
                  setShowDateOptionsModal(false)
                  setSelectedDateForOptions(null)
                  setShowAddModal(true)
                }}
              >
                <AddRounded className="mr-2" />
                Add New Date
              </Button>

              <Button
                variant="outline"
                className="w-full justify-center"
                onClick={() => {
                  const departures = groupsWithStatus.filter(
                    g =>
                      g.departureDate.split('T')[0] === selectedDateForOptions,
                  )
                  if (departures.length > 0) {
                    setSelectedDate(departures[0])
                    setShowViewModal(true)
                  }
                  setShowDateOptionsModal(false)
                  setSelectedDateForOptions(null)
                }}
              >
                View Existing
              </Button>

              <Button
                variant="outline"
                className="w-full justify-center"
                onClick={() => {
                  setShowDateOptionsModal(false)
                  setSelectedDateForOptions(null)
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
