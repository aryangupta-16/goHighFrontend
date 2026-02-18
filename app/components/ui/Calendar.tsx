'use client'

import {
  ChevronLeftRounded,
  ChevronRightRounded,
  EventAvailableRounded,
  EventBusyRounded,
} from '@mui/icons-material'
import { useMemo } from 'react'
import { Button } from './Button'

interface CalendarDate {
  date: Date
  isCurrentMonth: boolean
  isToday: boolean
  isMarked?: boolean
  markColor?: string
  events?: Array<{
    id: string
    title: string
    color: string
  }>
}

interface CalendarProps {
  currentDate: Date
  onDateChange: (date: Date) => void
  markedDates?: Array<{
    date: string
    color?: string
    events?: Array<{
      id: string
      title: string
      color: string
    }>
  }>
  onDateClick?: (date: Date) => void
}

export function Calendar({
  currentDate,
  onDateChange,
  markedDates = [],
  onDateClick,
}: CalendarProps) {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    const firstDayOfMonth = new Date(year, month, 1)
    const lastDayOfMonth = new Date(year, month + 1, 0)
    const firstDayOfWeek = firstDayOfMonth.getDay()
    const daysInMonth = lastDayOfMonth.getDate()

    const days: CalendarDate[] = []
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Set max date to 90 days from today
    const maxDate = new Date()
    maxDate.setDate(maxDate.getDate() + 90)
    maxDate.setHours(0, 0, 0, 0)

    // Previous month days
    const prevMonthLastDay = new Date(year, month, 0).getDate()
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthLastDay - i)
      const dateStr = date.toISOString().split('T')[0]
      const marked = markedDates.find(m => m.date === dateStr)

      days.push({
        date,
        isCurrentMonth: false,
        isToday: false,
        isMarked: !!marked,
        markColor: marked?.color,
        events: marked?.events,
      })
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dateStr = date.toISOString().split('T')[0]
      const marked = markedDates.find(m => m.date === dateStr)
      const isToday = date.getTime() === today.getTime()

      days.push({
        date,
        isCurrentMonth: true,
        isToday,
        isMarked: !!marked,
        markColor: marked?.color,
        events: marked?.events,
      })
    }

    // Next month days
    const remainingDays = 42 - days.length // 6 weeks * 7 days
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day)
      const dateStr = date.toISOString().split('T')[0]
      const marked = markedDates.find(m => m.date === dateStr)

      days.push({
        date,
        isCurrentMonth: false,
        isToday: false,
        isMarked: !!marked,
        markColor: marked?.color,
        events: marked?.events,
      })
    }

    return days
  }, [currentDate, markedDates])

  const handlePreviousMonth = () => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 1,
      1,
    )
    // Don't go before current month
    if (newDate >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      onDateChange(newDate)
    }
  }

  const handleNextMonth = () => {
    const maxDate = new Date()
    maxDate.setDate(maxDate.getDate() + 90)
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      1,
    )
    // Don't go beyond the month containing the max date
    if (newDate <= new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)) {
      onDateChange(newDate)
    }
  }

  const handleToday = () => {
    onDateChange(new Date())
  }

  const monthYear = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  // Calculate if navigation buttons should be disabled
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1)

  const maxDate = new Date()
  maxDate.setDate(maxDate.getDate() + 90)
  const maxMonthStart = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)

  const displayedMonthStart = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  )

  const isPrevDisabled = displayedMonthStart <= currentMonthStart
  const isNextDisabled = displayedMonthStart >= maxMonthStart

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[#1C1E1A]">{monthYear}</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="px-3 py-2" onClick={handleToday}>
            Today
          </Button>
          <Button
            variant="outline"
            className="px-2 py-2"
            onClick={handlePreviousMonth}
            disabled={isPrevDisabled}
          >
            <ChevronLeftRounded />
          </Button>
          <Button
            variant="outline"
            className="px-2 py-2"
            onClick={handleNextMonth}
            disabled={isNextDisabled}
          >
            <ChevronRightRounded />
          </Button>
        </div>
      </div>

      {/* Days of Week */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {daysOfWeek.map(day => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-[#6B7280] py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, index) => {
          const hasEvents = day.events && day.events.length > 0
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          const maxDate = new Date()
          maxDate.setDate(maxDate.getDate() + 90)
          maxDate.setHours(0, 0, 0, 0)

          const isPast = day.date < today
          const isBeyondMaxDate = day.date > maxDate
          const isDisabled = isPast || isBeyondMaxDate

          return (
            <button
              key={index}
              onClick={() =>
                onDateClick &&
                day.isCurrentMonth &&
                !isDisabled &&
                onDateClick(day.date)
              }
              disabled={!day.isCurrentMonth || isDisabled}
              className={`
                relative min-h-[80px] p-2 rounded-lg border transition-all
                ${
                  day.isCurrentMonth
                    ? 'bg-white border-[#E5E7EB] hover:border-[#2F6F4E] hover:shadow-md'
                    : 'bg-[#F7F8F5] border-transparent text-[#9CA3AF]'
                }
                ${day.isToday ? 'border-2 border-[#2F6F4E] bg-[#E6F2EC]' : ''}
                ${isDisabled && day.isCurrentMonth ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                ${!day.isCurrentMonth ? 'cursor-default' : ''}
              `}
            >
              <div className="flex flex-col h-full">
                <span
                  className={`text-sm font-medium ${
                    day.isToday ? 'text-[#2F6F4E] font-bold' : ''
                  }`}
                >
                  {day.date.getDate()}
                </span>

                {/* Events */}
                {hasEvents && (
                  <div className="flex-1 mt-1 space-y-1">
                    {day.events!.slice(0, 2).map((event, idx) => (
                      <div
                        key={event.id}
                        className={`text-xs px-1 py-0.5 rounded truncate ${
                          event.color === 'green'
                            ? 'bg-[#E6F2EC] text-[#2F6F4E]'
                            : event.color === 'yellow'
                              ? 'bg-[#FEF3C7] text-[#92400E]'
                              : 'bg-[#FEE2E2] text-[#DC2626]'
                        }`}
                        title={event.title}
                      >
                        {event.title}
                      </div>
                    ))}
                    {day.events!.length > 2 && (
                      <div className="text-xs text-[#6B7280]">
                        +{day.events!.length - 2} more
                      </div>
                    )}
                  </div>
                )}

                {/* Marked indicator */}
                {day.isMarked && !hasEvents && (
                  <div className="mt-auto flex justify-center">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        day.markColor === 'green'
                          ? 'bg-[#2F6F4E]'
                          : day.markColor === 'yellow'
                            ? 'bg-[#F59E0B]'
                            : 'bg-[#DC2626]'
                      }`}
                    />
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <EventAvailableRounded fontSize="small" className="text-[#2F6F4E]" />
          <span className="text-[#6B7280]">Open</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
          <span className="text-[#6B7280]">Full</span>
        </div>
        <div className="flex items-center gap-2">
          <EventBusyRounded fontSize="small" className="text-[#DC2626]" />
          <span className="text-[#6B7280]">Past</span>
        </div>
      </div>
    </div>
  )
}
