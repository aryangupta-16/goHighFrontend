import Link from "next/link";

export type NavItem = {
  label: string;
  href: string;
};

export const TRAVELLER_NAV_ITEMS: NavItem[] = [
  { label: "Explore Treks", href: "/treks" },
  { label: "My Bookings", href: "/traveller/bookings" },
  { label: "Operators", href: "/operators" },
  { label: "For Organizers", href: "/operator" },
];

export const OPERATOR_NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/operator/dashboard" },
  { label: "Bookings", href: "/operator/bookings" },
  { label: "Treks & Inventory", href: "/operator/treks-inventory" },
  { label: "Payouts", href: "/operator/payouts" },
];

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/admin" },
  { label: "Users", href: "/admin/users" },
  { label: "Operators", href: "/admin/operators" },
  { label: "Treks", href: "/admin/treks" },
];

export function Navigation({
  items = TRAVELLER_NAV_ITEMS,
  activePath,
  className = "hidden md:flex gap-6",
}: {
  items?: NavItem[];
  activePath?: string;
  className?: string;
}) {
  return (
    <nav className={className} aria-label="Primary navigation">
      {items.map((item) => {
        const isActive = activePath?.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className="text-[#1C1E1A] hover:text-[#2F6F4E]"
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
