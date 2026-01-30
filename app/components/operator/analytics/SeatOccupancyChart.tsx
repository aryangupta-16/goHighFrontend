'use client'

import { useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { seatOccupancyData, availableMonths } from '@/app/data/analytics'
import { useOccupancy } from '@/app/lib/hooks/analytics/useAnalytics'
import { MenuItem, Select, FormControl } from '@mui/material'
import { ChartWrapper } from './ChartWrapper'

interface SeatOccupancyChartProps {
  useMockData?: boolean
}

export function SeatOccupancyChart({
  useMockData = true,
}: SeatOccupancyChartProps) {
  const currentDate = new Date()
  const currentYear = currentDate.getFullYear()
  const currentMonthNum = currentDate.getMonth() // 0-11

  const [selectedYear, setSelectedYear] = useState(currentYear)
  const [selectedMonth, setSelectedMonth] = useState(currentMonthNum + 1) // 1-12

  // Generate YYYY-MM format for API
  const formattedMonth = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}`

  // For mock data, use month name
  const mockMonthName = new Date(
    selectedYear,
    selectedMonth - 1,
  ).toLocaleDateString('en-US', { month: 'long' })

  const {
    data: apiData,
    isLoading,
    isError,
    refetch,
  } = useOccupancy(formattedMonth, !useMockData)

  const occupancyData = useMockData
    ? seatOccupancyData[mockMonthName] || []
    : apiData?.data?.treks || []

  const isEmpty = !useMockData && occupancyData.length === 0

  // Sort by occupancy descending
  const sortedData = [...occupancyData].sort(
    (a, b) => b.occupancy - a.occupancy,
  )

  const getOccupancyColor = (occupancy: number) => {
    if (occupancy >= 80) return '#2F6F4E'
    if (occupancy >= 50) return '#F59E0B'
    return '#DC2626'
  }

  // Generate year options (last 3 years)
  const yearOptions = Array.from({ length: 3 }, (_, i) => currentYear - i)

  // Month options (1-12)
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]

  const option = {
    backgroundColor: 'transparent',
    animation: true,
    animationDuration: 800,
    animationEasing: 'cubicOut',
    grid: {
      left: '3%',
      right: '8%',
      bottom: '5%',
      top: '5%',
      containLabel: true,
    },
    tooltip: {
      trigger: 'item',
      confineToContainer: true,
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#E5E7EB',
      borderWidth: 1,
      borderRadius: 12,
      padding: 16,
      textStyle: {
        color: '#1C1E1A',
        fontSize: 14,
      },
      formatter: (params: any) => {
        const trek = sortedData[params.dataIndex]
        return `
          <div style="font-weight: 600; margin-bottom: 8px;">${trek.trekName}</div>
          <div style="font-size: 14px; color: #6B7280; margin-bottom: 4px;">
            ${trek.filledSeats} / ${trek.totalSeats} seats filled
          </div>
          <div style="font-size: 18px; font-weight: 700; color: ${getOccupancyColor(trek.occupancy)};">
            ${trek.occupancy}% occupancy
          </div>
        `
      },
    },
    xAxis: {
      type: 'value',
      max: 100,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        lineStyle: {
          color: '#E5E7EB',
          type: 'dashed',
        },
      },
      axisLabel: {
        color: '#6B7280',
        fontSize: 11,
        formatter: (value: number) => `${value}%`,
      },
    },
    yAxis: {
      type: 'category',
      data: sortedData.map(d => d.trekName),
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#1C1E1A',
        fontSize: 12,
        fontWeight: 500,
        margin: 12,
      },
    },
    series: [
      {
        name: 'Occupancy',
        type: 'bar',
        data: sortedData.map(d => ({
          value: d.occupancy,
          itemStyle: {
            color: getOccupancyColor(d.occupancy),
            borderRadius: [0, 8, 8, 0],
          },
        })),
        barWidth: '60%',
        label: {
          show: true,
          position: 'right',
          color: '#1C1E1A',
          fontSize: 13,
          fontWeight: 600,
          formatter: (params: any) => `${params.value}%`,
          offset: [8, 0],
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowOffsetY: 0,
          },
        },
      },
    ],
  }

  return (
    <ChartWrapper
      title="Seat Occupancy by Trek"
      description="Track seat utilization across your treks"
      isLoading={!useMockData && isLoading}
      isError={!useMockData && isError}
      isEmpty={isEmpty}
      onRetry={() => refetch()}
      onRefresh={() => refetch()}
      headerActions={
        <div className="flex gap-2">
          <FormControl size="small" className="min-w-[100px]">
            <Select
              value={selectedYear}
              onChange={e => setSelectedYear(Number(e.target.value))}
              className="rounded-xl"
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#E5E7EB',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#2F6F4E',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#2F6F4E',
                },
              }}
            >
              {yearOptions.map(year => (
                <MenuItem key={year} value={year}>
                  {year}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl size="small" className="min-w-[120px]">
            <Select
              value={selectedMonth}
              onChange={e => setSelectedMonth(Number(e.target.value))}
              className="rounded-xl"
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#E5E7EB',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#2F6F4E',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#2F6F4E',
                },
              }}
            >
              {monthNames.map((month, index) => (
                <MenuItem key={index + 1} value={index + 1}>
                  {month}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
      }
    >
      <div className="h-[340px]">
        <ReactECharts
          option={option}
          style={{ height: '100%', width: '100%' }}
        />
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#2F6F4E]" />
          <span className="text-[#6B7280]">&gt;80% (Excellent)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#F59E0B]" />
          <span className="text-[#6B7280]">50-80% (Good)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#DC2626]" />
          <span className="text-[#6B7280]">&lt;50% (Low)</span>
        </div>
      </div>
    </ChartWrapper>
  )
}
