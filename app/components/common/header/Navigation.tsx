import Link from "next/link";

const NAV_ITEMS = [
  { label: "Explore Treks", href: "/treks" },
  { label: "Destinations", href: "/destinations" },
  { label: "Safety", href: "/safety" },
  { label: "For Organizers", href: "/onboarding/operators" },
];

export function Navigation() {
  return (
    <nav className="hidden md:flex gap-6" aria-label="Primary navigation">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-[#1C1E1A] text-[0.95rem] hover:text-[#2F6F4E] transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
