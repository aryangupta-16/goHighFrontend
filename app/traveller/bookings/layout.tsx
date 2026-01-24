'use client'

import { ReactNode } from 'react'
import { AuthGuard } from '@/app/lib/guards'

export default function TravellerBookingsLayout({
  children,
}: {
  children: ReactNode
}) {
  return <AuthGuard>{children}</AuthGuard>
}
