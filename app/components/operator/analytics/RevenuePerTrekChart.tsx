'use client'

import ReactECharts from 'echarts-for-react'
import { trekRevenueData } from '@/app/data/analytics'
import { useRevenueByTrek } from '@/app/lib/hooks/analytics/useAnalytics'
import { ChartWrapper } from './ChartWrapper'

interface RevenuePerTrekChartProps {
  useMockData?: boolean
}

export function RevenuePerTrekChart({
  useMockData = true,
}: RevenuePerTrekChartProps) {
  const {
    data: apiData,
    isLoading,
    isError,
    refetch,
  } = useRevenueByTrek(5, 'all', !useMockData)

  const data = useMockData ? trekRevenueData : apiData?.data || []
  const isEmpty = !useMockData && data.length === 0
  const option = {
    backgroundColor: 'transparent',
    animation: true,
    animationDuration: 800,
    animationEasing: 'cubicOut',
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '15%',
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
        return `
          <div style="font-weight: 600; margin-bottom: 4px;">${params.name}</div>
          <div style="font-size: 18px; font-weight: 700; color: #2F6F4E;">
            ₹${params.value.toLocaleString('en-IN')}
          </div>
        `
      },
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.trekName),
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
        interval: 0,
        rotate: 20,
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
        type: 'bar',
        data: data.map((d, index) => ({
          value: d.revenue,
          itemStyle: {
            color:
              index === 0
                ? '#2F6F4E'
                : {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                      {
                        offset: 0,
                        color: '#2F6F4E',
                      },
                      {
                        offset: 1,
                        color: '#3D8A62',
                      },
                    ],
                  },
            borderRadius: [8, 8, 0, 0],
          },
        })),
        barWidth: '50%',
        label: {
          show: true,
          position: 'top',
          color: '#1C1E1A',
          fontSize: 12,
          fontWeight: 600,
          formatter: (params: any) => `₹${(params.value / 1000).toFixed(0)}k`,
        },
        emphasis: {
          itemStyle: {
            color: '#265940',
            shadowBlur: 10,
            shadowColor: 'rgba(47, 111, 78, 0.5)',
          },
        },
      },
    ],
  }

  return (
    <ChartWrapper
      title="Top 5 Treks by Revenue"
      description="Identify your best-performing treks"
      isLoading={!useMockData && isLoading}
      isError={!useMockData && isError}
      isEmpty={isEmpty}
      onRetry={() => refetch()}
      onRefresh={() => refetch()}
    >
      <div className="h-[300px] sm:h-[350px] lg:h-[400px]">
        <ReactECharts
          option={option}
          style={{ height: '100%', width: '100%' }}
          opts={{ renderer: 'canvas' }}
        />
      </div>
    </ChartWrapper>
  )
}
