'use client'

import { useState, useEffect } from 'react'
import ReactECharts from 'echarts-for-react'
import {
  trekBookingsData,
  trekOfferings as mockTrekOfferings,
} from '@/app/data/analytics'
import { useWeeklyBookings } from '@/app/lib/hooks/analytics/useAnalytics'
import { useMyOfferings } from '@/app/lib/hooks/offerings/useOfferings'
import { MenuItem, Select, FormControl } from '@mui/material'
import { ChartWrapper } from './ChartWrapper'

interface BookingsOverTimeChartProps {
  useMockData?: boolean
}

export function BookingsOverTimeChart({
  useMockData = true,
}: BookingsOverTimeChartProps) {
  const [selectedTrek, setSelectedTrek] = useState('all')
  const [selectedTrekId, setSelectedTrekId] = useState<string | undefined>(
    undefined,
  )

  const { data: offeringsData } = useMyOfferings(
    !useMockData ? { limit: 100 } : undefined,
  )
  const {
    data: apiData,
    isLoading,
    isError,
    refetch,
  } = useWeeklyBookings(12, selectedTrekId, !useMockData)

  const trekOfferings = useMockData
    ? mockTrekOfferings
    : [
        { id: 'all', name: 'All Treks', trekId: undefined },
        ...(Array.isArray(offeringsData)
          ? offeringsData.map((o: any) => ({
              id: o.id,
              name: o.trekTitle || 'Unknown Trek',
              trekId: o.trekId,
            }))
          : []),
      ]

  const handleTrekChange = (offeringId: string) => {
    setSelectedTrek(offeringId)
    if (offeringId === 'all') {
      setSelectedTrekId(undefined)
    } else {
      const offering = trekOfferings.find(t => t.id === offeringId)
      setSelectedTrekId(offering?.trekId)
    }
  }

  const bookingsData = useMockData
    ? trekBookingsData[selectedTrek] || trekBookingsData.all
    : apiData?.data || []
  console.log('apiData', apiData)
  console.log('bookingsData', bookingsData)
  const isEmpty = !useMockData && bookingsData.length === 0

  useEffect(() => {
    if (
      !useMockData &&
      selectedTrek !== 'all' &&
      !trekOfferings.find(t => t.id === selectedTrek)
    ) {
      setSelectedTrek('all')
    }
  }, [useMockData, selectedTrek, trekOfferings])

  const option = {
    backgroundColor: 'transparent',
    animation: true,
    animationDuration: 800,
    animationEasing: 'cubicOut',
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      top: '10%',
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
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
        const data = params[0]
        return `
          <div style="font-weight: 600; margin-bottom: 4px;">${data.name}</div>
          <div style="font-size: 18px; font-weight: 700; color: #3B82F6;">
            ${data.value} bookings
          </div>
        `
      },
    },
    xAxis: {
      type: 'category',
      data: bookingsData.map(d => d.week),
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: '#6B7280',
        fontSize: 11,
        fontWeight: 500,
        margin: 12,
      },
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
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
      },
    },
    series: [
      {
        name: 'Bookings',
        type: 'line',
        smooth: true,
        data: bookingsData.map(d => d.bookings),
        lineStyle: {
          color: '#3B82F6',
          width: 3,
        },
        itemStyle: {
          color: '#3B82F6',
        },
        symbol: 'circle',
        symbolSize: 6,
        emphasis: {
          focus: 'series',
          itemStyle: {
            color: '#3B82F6',
            borderColor: '#fff',
            borderWidth: 2,
            shadowBlur: 10,
            shadowColor: 'rgba(59, 130, 246, 0.5)',
          },
        },
      },
    ],
  }

  return (
    <ChartWrapper
      title="Bookings Over Time"
      description="Track demand trends per trek"
      isLoading={!useMockData && isLoading}
      isError={!useMockData && isError}
      isEmpty={isEmpty}
      onRetry={() => refetch()}
      onRefresh={() => refetch()}
      headerActions={
        <FormControl size="small" className="min-w-[200px]">
          <Select
            value={selectedTrek}
            onChange={e => handleTrekChange(e.target.value)}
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
            {trekOfferings.map(trek => (
              <MenuItem key={trek.id} value={trek.id}>
                {trek.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      }
    >
      <div className="h-[300px]">
        <ReactECharts
          option={option}
          style={{ height: '100%', width: '100%' }}
        />
      </div>
    </ChartWrapper>
  )
}
