import Link from 'next/link'

export type NavItem = {
  label: string
  href: string
}

export const TRAVELLER_NAV_ITEMS: NavItem[] = [
  { label: 'Explore Treks', href: '/treks' },
  { label: 'Community', href: '/community' },
  { label: 'My Bookings', href: '/traveller/bookings' },
  { label: 'Operators', href: '/operators' },
  { label: 'For Organizers', href: '/operator' },
]

export const OPERATOR_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/operator/dashboard' },
  { label: 'Treks', href: '/operator/treks' },
  { label: 'Bookings', href: '/operator/bookings' },
  { label: 'Leads', href: '/operator/leads' },
  { label: 'Upcoming Departures', href: '/operator/upcoming-departures' },
]

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Users', href: '/admin/users' },
  { label: 'Operators', href: '/admin/operators' },
  { label: 'Treks', href: '/admin/treks' },
]

export function Navigation({
  items = TRAVELLER_NAV_ITEMS,
  className = 'hidden md:flex gap-6',
}: {
  items?: NavItem[]
  activePath?: string
  className?: string
}) {
  // Filter out hidden items (e.g., "My Bookings")
  const visibleItems = items.filter(item => item.label !== 'My Bookings')

  return (
    <nav className={className} aria-label="Primary navigation">
      {visibleItems.map(item => {
        return (
          <Link
            key={item.href}
            href={item.href}
            className="text-[#1C1E1A] hover:text-[#2F6F4E]"
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
