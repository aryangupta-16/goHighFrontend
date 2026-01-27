export function SkeletonCard({ variant = 'default' }: { variant?: 'default' | 'compact' | 'wide' }) {
  if (variant === 'compact') {
    return (
      <div className="animate-pulse rounded-2xl bg-white p-4 shadow-sm border border-[#E5E7EB]">
        <div className="h-32 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-xl mb-3" />
        <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-3/4 mb-2" />
        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-1/2" />
      </div>
    )
  }

  if (variant === 'wide') {
    return (
      <div className="animate-pulse rounded-2xl bg-white p-6 shadow-sm border border-[#E5E7EB]">
        <div className="flex gap-6">
          <div className="w-48 h-48 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-xl flex-shrink-0" />
          <div className="flex-1 space-y-4">
            <div className="h-6 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-3/4" />
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-full" />
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-5/6" />
            <div className="flex gap-2 mt-4">
              <div className="h-10 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-24" />
              <div className="h-10 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-24" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-pulse rounded-2xl bg-white p-6 shadow-sm border border-[#E5E7EB]">
      <div className="h-48 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-xl mb-4" />
      <div className="h-6 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-3/4 mb-3" />
      <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-1/2 mb-4" />
      <div className="flex gap-2">
        <div className="h-10 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-20" />
        <div className="h-10 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-20" />
      </div>
    </div>
  )
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm border border-[#E5E7EB]">
      <div className="animate-pulse space-y-3">
        {/* Header */}
        <div className="flex gap-4 pb-3 border-b border-[#E5E7EB]">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded flex-1"
            />
          ))}
        </div>
        {/* Rows */}
        {[...Array(rows)].map((_, i) => (
          <div key={i} className="flex gap-4 py-3">
            {[...Array(5)].map((_, j) => (
              <div
                key={j}
                className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded flex-1"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
