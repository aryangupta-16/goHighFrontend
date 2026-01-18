"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const FOOTER_LINKS = [
  {
    title: "Explore",
    links: [
      { label: "All Treks", href: "/treks" },
      { label: "By Difficulty", href: "/treks?filter=difficulty" },
      { label: "By Region", href: "/destinations" },
      { label: "Seasonal Treks", href: "/treks?filter=seasonal" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Safety Standards", href: "/safety" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "For Organizers",
    links: [
      { label: "List a Trek", href: "/organizers/onboard" },
      { label: "Pricing", href: "/organizers/pricing" },
      { label: "Dashboard", href: "/organizers" },
      { label: "Help Center", href: "/organizers/help" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Cancellation Policy", href: "/cancellation" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export function Footer() {
  const pathname = usePathname();
  
  // Hide footer on admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="mt-24 bg-white border-t border-[#E5E7EB]">
      {/* Trust Strip */}
      <div className="mx-auto max-w-[1200px] px-5 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
        <div>
          <p className="font-medium text-[#1C1E1A]">Verified Organizers</p>
          <p className="text-[#6B7280] mt-1">
            Trusted & experienced trek leaders
          </p>
        </div>
        <div>
          <p className="font-medium text-[#1C1E1A]">Safety First</p>
          <p className="text-[#6B7280] mt-1">
            Medical kits & emergency protocols
          </p>
        </div>
        <div>
          <p className="font-medium text-[#1C1E1A]">Transparent Pricing</p>
          <p className="text-[#6B7280] mt-1">No hidden costs or surprises</p>
        </div>
        <div>
          <p className="font-medium text-[#1C1E1A]">Support</p>
          <p className="text-[#6B7280] mt-1">Help when you need it</p>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-[1200px] px-5 py-12 grid grid-cols-2 sm:grid-cols-4 gap-10">
        {FOOTER_LINKS.map((section) => (
          <div key={section.title}>
            <h4 className="text-sm font-medium text-[#1C1E1A] mb-4">
              {section.title}
            </h4>
            <ul className="space-y-3">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#6B7280] hover:text-[#2F6F4E] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Legal Bar */}
      <div className="border-t border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-5 py-6 flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between text-sm text-[#6B7280]">
          <p>© {new Date().getFullYear()} GoHigh. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-[#2F6F4E]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#2F6F4E]">
              Terms
            </Link>
            <Link href="/refunds" className="hover:text-[#2F6F4E]">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
