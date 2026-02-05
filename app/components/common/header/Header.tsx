'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import {
  Navigation,
  TRAVELLER_NAV_ITEMS,
  OPERATOR_NAV_ITEMS,
} from './Navigation'
import { useAuth, useLogout } from '@/app/lib/hooks'

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const { user, isAuthenticated } = useAuth()
  const { mutate: logout, isPending: isLoggingOut } = useLogout()

  // Determine navigation based on user role
  const isOperator = user?.role === 'operator'
  const isAdmin = user?.role === 'admin'
  const navItems = isOperator ? OPERATOR_NAV_ITEMS : TRAVELLER_NAV_ITEMS

  // Hide header on admin pages - they have their own AdminLayout
  const shouldHideHeader = isAdmin && pathname?.startsWith('/admin')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
  }

  // Return null after all hooks have been called
  if (shouldHideHeader) {
    return null
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled ? 'bg-white/95 shadow-[0_1px_0_#E5E7EB]' : 'bg-white'
      }`}
    >
      <div className="px-5 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-row gap-24 items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/gokredo-logo1.png"
              alt="gokredo"
              width={400}
              height={100}
              priority
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <Navigation items={navItems} activePath={pathname || '/'} />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:inline-flex px-3.5 py-2 rounded-md border border-[#E5E7EB] text-[#1C1E1A] text-[0.9rem] hover:border-[#2F6F4E] hover:text-[#2F6F4E] transition-colors"
          >
            Contact Us
          </Link>
          {isAuthenticated ? (
            <>
              {/* Profile - Desktop (Direct Link) */}
              <button
                onClick={() => {
                  const profileUrl = user?.role === 'operator' ? '/operator/profile' : '/profile'
                  router.push(profileUrl)
                }}
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-md border border-[#E5E7EB] hover:border-[#2F6F4E] transition-colors"
                aria-label="Go to profile"
              >
                <PersonOutlineIcon sx={{ fontSize: 20 }} />
                <span className="text-sm">Profile</span>
              </button>
            </>
          ) : (
            <>
              {/* Guest Actions - Desktop */}
              <Link
                href="/auth/login"
                className="hidden sm:inline-flex px-3.5 py-2 rounded-md border border-[#2F6F4E] text-[#2F6F4E] text-[0.9rem] hover:bg-[#E6F2EC] transition-colors"
              >
                Login
              </Link>

              <Link
                href="/auth/signup"
                className="hidden sm:inline-flex px-3.5 py-2 rounded-md bg-[#2F6F4E] text-white text-[0.9rem] hover:bg-[#265940] transition-colors"
              >
                Sign up
              </Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-[#374151]"
            onClick={() => setIsMobileOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={isMobileOpen}
          >
            <MenuRoundedIcon />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden border-t border-[#E5E7EB] bg-white">
          <nav className="flex flex-col px-5 py-4">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-[#1C1E1A] text-[0.95rem]"
                onClick={() => setIsMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              className="py-3 text-[#1C1E1A] text-[0.95rem]"
              onClick={() => setIsMobileOpen(false)}
            >
              Contact Us
            </Link>

            <div className="border-t border-[#E5E7EB] my-2"></div>

            {isAuthenticated ? (
              <>
                <div className="py-2 text-sm text-[#6B7280]">
                  Signed in as{' '}
                  <span className="font-medium text-[#1C1E1A]">
                    {user?.name}
                  </span>
                </div>
                <Link
                  href={user?.role === 'operator' ? '/operator/profile' : '/profile'}
                  className="py-3 text-[#1C1E1A] text-[0.95rem]"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout()
                    setIsMobileOpen(false)
                  }}
                  disabled={isLoggingOut}
                  className="py-3 text-left text-red-600 text-[0.95rem] flex items-center gap-2"
                >
                  <LogoutRoundedIcon sx={{ fontSize: 18 }} />
                  {isLoggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="py-3 text-[#1C1E1A] text-[0.95rem]"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Login
                </Link>

                <Link
                  href="/auth/signup"
                  className="py-3 text-[#2F6F4E] font-medium"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Sign up
                </Link>

                <Link
                  href="/operator"
                  className="py-3 text-[#2F6F4E] font-medium"
                  onClick={() => setIsMobileOpen(false)}
                >
                  For Organizers
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
