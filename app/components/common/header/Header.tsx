"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import {
  Navigation,
  TRAVELLER_NAV_ITEMS,
  OPERATOR_NAV_ITEMS,
} from "./Navigation";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isOperator = pathname?.startsWith("/operator");
  const navItems = isOperator ? OPERATOR_NAV_ITEMS : TRAVELLER_NAV_ITEMS;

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
          <Navigation items={navItems} activePath={pathname || "/"} />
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

          <Link
            href="/auth/signup"
            className="hidden sm:inline-flex px-3.5 py-2 rounded-md bg-[#2F6F4E] text-white text-[0.9rem] hover:bg-[#265940] transition-colors"
          >
            Sign up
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
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-[#1C1E1A] text-[0.95rem]"
                onClick={() => setIsMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {!isOperator && (
              <>
                <Link
                  href="/auth/login"
                  className="py-3 text-[#1C1E1A] text-[0.95rem]"
                >
                  Login
                </Link>

                <Link
                  href="/auth/signup"
                  className="py-3 text-[#2F6F4E] font-medium"
                >
                  Sign up
                </Link>

                <Link
                  href="/organizers/onboard"
                  className="py-3 text-[#2F6F4E] font-medium"
                >
                  List a Trek
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
