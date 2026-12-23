"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Our Team", href: "/team/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Careers", href: "/careers/" },
  { label: "Contact Us", href: "/contact/" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2DDD0]/80 bg-[#FAF8F3]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Logo variant="dark" />

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-[#163D32] underline decoration-[#C6A46C] decoration-2 underline-offset-8"
                  : "text-[#202823]/80 hover:text-[#163D32]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/booking/"
            className="inline-flex items-center justify-center rounded-full bg-[#163D32] px-5 py-2.5 text-sm font-medium text-[#FAF8F3] shadow-xs transition-all hover:bg-[#0F2B23] hover:shadow-sm"
          >
            Book Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DDD0] text-[#163D32] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E2DDD0] bg-[#FAF8F3] px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-[#163D32]/10 text-[#163D32]"
                    : "text-[#202823] hover:bg-[#F2EFE7]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/booking/"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#163D32] px-5 py-3 text-sm font-medium text-[#FAF8F3]"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
