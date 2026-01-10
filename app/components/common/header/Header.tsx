"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

const NAV_ITEMS = [
  { label: "Explore Treks", href: "/treks" },
  { label: "Destinations", href: "/destinations" },
  { label: "Safety", href: "/safety" },
  { label: "For Organizers", href: "/organizers" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled ? "bg-white/95 shadow-[0_1px_0_#E5E7EB]" : "bg-white"
      }`}
    >
      <div className=" px-5 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-row gap-24 items-center">
          <Link href="/" className="flex items-center ">
            <Image
              src="/logo.png"
              alt="GoHigh"
              width={400}
              height={40}
              priority
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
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
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Search treks"
            className="text-[#374151] hover:text-[#2F6F4E] transition-colors"
          >
            <SearchRoundedIcon />
          </button>

          <Link
            href="/auth/login"
            className="hidden sm:inline-flex px-3.5 py-2 rounded-md border border-[#2F6F4E] text-[#2F6F4E] text-[0.9rem] hover:bg-[#E6F2EC] transition-colors"
          >
            Login
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-[#374151]"
            onClick={() => setIsMobileOpen((v) => !v)}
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
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-[#1C1E1A] text-[0.95rem]"
                onClick={() => setIsMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <Link href="/login" className="py-3 text-[#1C1E1A] text-[0.95rem]">
              Login
            </Link>

            <Link
              href="/organizers/onboard"
              className="py-3 text-[#2F6F4E] font-medium"
            >
              List a Trek
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
