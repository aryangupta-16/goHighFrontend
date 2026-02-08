'use client'

import { useWeeklyRevenue } from '@/app/lib/hooks/analytics/useAnalytics'
import ReactECharts from 'echarts-for-react'
import { ChartWrapper } from './ChartWrapper'

// Format numbers in Indian numbering system (K, L, Cr)
function formatIndianNumber(num: number): string {
  const crore = 10000000 // 1 Cr = 1,00,00,000
  const lakh = 100000 // 1 L = 1,00,000
  const thousand = 1000 // 1 K = 1,000

  if (num >= crore) {
    const crores = num / crore
    return crores % 1 === 0
      ? `${crores.toFixed(0)}Cr`
      : `${crores.toFixed(2)}Cr`
  } else if (num >= lakh) {
    const lakhs = num / lakh
    return lakhs % 1 === 0 ? `${lakhs.toFixed(0)}L` : `${lakhs.toFixed(2)}L`
  } else if (num >= thousand) {
    const thousands = num / thousand
    return thousands % 1 === 0
      ? `${thousands.toFixed(0)}K`
      : `${thousands.toFixed(2)}K`
  }

  return num.toString()
}

export function RevenuePerWeekChart() {
  const {
    data: apiData,
    isLoading,
    isError,
    refetch,
  } = useWeeklyRevenue(12, true)

  const data = apiData?.data || []
  const isEmpty = data.length === 0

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
        formatter: (value: number) => `₹${formatIndianNumber(value)}`,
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
      isLoading={isLoading}
      isError={isError}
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
