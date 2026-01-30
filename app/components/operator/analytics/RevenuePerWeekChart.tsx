'use client'

import ReactECharts from 'echarts-for-react'
import { weeklyRevenueData } from '@/app/data/analytics'
import { useWeeklyRevenue } from '@/app/lib/hooks/analytics/useAnalytics'
import { ChartWrapper } from './ChartWrapper'

interface RevenuePerWeekChartProps {
  useMockData?: boolean
}

export function RevenuePerWeekChart({
  useMockData = true,
}: RevenuePerWeekChartProps) {
  const {
    data: apiData,
    isLoading,
    isError,
    refetch,
  } = useWeeklyRevenue(12, !useMockData)

  const data = useMockData ? weeklyRevenueData : apiData?.data || []
  const isEmpty = !useMockData && data.length === 0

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
        const chartData = params[0]
        const revenue = chartData.value
        const week = chartData.name
        const dataPoint = data[chartData.dataIndex]

        let changeText = ''
        if (dataPoint?.previousWeekRevenue) {
          const change =
            ((revenue - dataPoint.previousWeekRevenue) /
              dataPoint.previousWeekRevenue) *
            100
          const changeSign = change >= 0 ? '+' : ''
          changeText = `<div style="margin-top: 8px; font-size: 12px; color: ${change >= 0 ? '#2F6F4E' : '#DC2626'}">
            ${changeSign}${change.toFixed(1)}% vs previous week
          </div>`
        }

        return `
          <div style="font-weight: 600; margin-bottom: 4px;">${week}</div>
          <div style="font-size: 18px; font-weight: 700; color: #2F6F4E;">
            ₹${revenue.toLocaleString('en-IN')}
          </div>
          ${changeText}
        `
      },
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.week),
      boundaryGap: false,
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
        formatter: (value: number) => `₹${(value / 1000).toFixed(0)}k`,
      },
    },
    series: [
      {
        name: 'Revenue',
        type: 'line',
        smooth: true,
        data: data.map(d => d.revenue),
        lineStyle: {
          color: '#2F6F4E',
          width: 3,
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: 'rgba(47, 111, 78, 0.3)',
              },
              {
                offset: 1,
                color: 'rgba(47, 111, 78, 0.02)',
              },
            ],
          },
        },
        symbol: 'none',
        emphasis: {
          focus: 'series',
          itemStyle: {
            color: '#2F6F4E',
            borderColor: '#fff',
            borderWidth: 2,
          },
        },
      },
    ],
  }

  return (
    <ChartWrapper
      title="Revenue per Week"
      description="Track your business growth week over week"
      isLoading={!useMockData && isLoading}
      isError={!useMockData && isError}
      isEmpty={isEmpty}
      onRetry={() => refetch()}
      onRefresh={() => refetch()}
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
