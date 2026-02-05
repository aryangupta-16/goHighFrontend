'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter, usePathname } from 'next/navigation'
import {
  Menu,
  Close,
  Dashboard,
  People,
  Business,
  Terrain,
  LocalOffer,
  BookOnline,
  RateReview,
  Payment,
  Settings,
  Logout,
  Image as ImageIcon,
} from '@mui/icons-material'
import { useMe } from '@/app/lib/hooks'
import { useAuthStore } from '@/app/lib/store'

interface AdminLayoutProps {
  children: React.ReactNode
}

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: Dashboard },
  { href: '/admin/users', label: 'Users', icon: People },
  { href: '/admin/operators', label: 'Operators', icon: Business },
  { href: '/admin/treks', label: 'Treks', icon: Terrain },
  { href: '/admin/offerings', label: 'Offerings', icon: LocalOffer },
  { href: '/admin/offerings/images', label: 'Trek Images', icon: ImageIcon },
  { href: '/admin/bookings', label: 'Bookings', icon: BookOnline },
  { href: '/admin/reviews', label: 'Reviews', icon: RateReview },
  { href: '/admin/payouts', label: 'Payouts', icon: Payment },
]

export function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const { data: user, isLoading } = useMe()
  const clearAuth = useAuthStore(state => state.clearAuth)

  // Check if user is admin
  if (!isLoading && user?.role !== 'admin') {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F7F8F5]">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1C1E1A]">Access Denied</h1>
          <p className="mt-2 text-[#6B7280]">
            You don't have permission to access this page.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block text-[#2F6F4E] hover:underline"
          >
            Go Home
          </Link>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    clearAuth()
    router.push('/auth/login')
  }

  return (
    <div className="flex h-screen bg-[#F7F8F5]">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-full w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="border-b border-[#E5E7EB] p-6">
          <Link href="/admin" className="flex items-center gap-2">
            <Image
              src="/assets/logos/gokredo_black.png"
              alt="gokredo Logo"
              width={512}
              height={512}
              className="h-16 w-auto"
            />
            <span className="text-xl font-bold text-[#1C1E1A]">
              gokredo Admin
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="space-y-1 p-4">
          {navItems.map(item => {
            const Icon = item.icon
            // For exact match: either the path is exactly the href, or starts with href + '/'
            // but we need to handle special cases:
            // - Dashboard (/admin) should only match exactly /admin
            // - /admin/offerings should not match when on /admin/offerings/images
            let isActive = false

            if (item.href === '/admin') {
              // Dashboard: only match exactly /admin
              isActive = pathname === '/admin'
            } else {
              // For other routes: match exact path or sub-paths
              // But check if there's a more specific route that matches better
              const moreSpecificRoute = navItems.find(
                nav =>
                  nav.href !== item.href &&
                  nav.href.startsWith(item.href) &&
                  pathname.startsWith(nav.href),
              )

              if (moreSpecificRoute) {
                // There's a more specific route that matches, so this isn't active
                isActive = false
              } else {
                // No more specific route, check normal match
                isActive =
                  pathname === item.href || pathname.startsWith(item.href + '/')
              }
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#2F6F4E] text-white'
                    : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* User Menu */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-[#E5E7EB] p-4">
          <div className="mb-4 space-y-2">
            {user && (
              <>
                <p className="text-xs font-medium uppercase text-[#6B7280]">
                  Logged in as
                </p>
                <p className="font-medium text-[#1C1E1A]">{user.name}</p>
                <p className="text-xs text-[#6B7280]">{user.email}</p>
              </>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg bg-[#FEE2E2] px-4 py-2 text-sm font-medium text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
          >
            <Logout className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar */}
        <header className="border-b border-[#E5E7EB] bg-white shadow-sm">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? (
                <Close className="h-6 w-6 text-[#1C1E1A]" />
              ) : (
                <Menu className="h-6 w-6 text-[#1C1E1A]" />
              )}
            </button>

            {/* Spacer */}
            <div className="flex-1 md:hidden" />

            {/* User info on mobile */}
            <div className="text-right text-sm text-[#6B7280] md:hidden">
              {user?.name}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}

export default AdminLayout
