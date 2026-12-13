"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";
  const navLink = `inline-flex min-h-8 items-center whitespace-nowrap rounded text-slate-700 hover:text-slate-900 hover:underline underline-offset-4 ${focus}`;
  const drawerLink = `flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 ${focus}`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link href="/" className={`flex items-center gap-2.5 shrink-0 rounded ${focus}`}>
          <svg
            aria-hidden="true"
            focusable="false"
            width="28"
            height="28"
            viewBox="0 0 64 64"
            className="shrink-0"
          >
            <rect width="64" height="64" rx="13" fill="#0f172a" />
            <path d="M8 44A24 24 0 0 1 56 44" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M32 44L43.2 32.5" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
            <circle cx="32" cy="44" r="5" fill="#60a5fa" />
          </svg>
          <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
            CalcMyPower
          </span>
          <span className="hidden sm:inline-block text-sm text-slate-600 whitespace-nowrap">
            Power calculators
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-5 text-sm font-medium">
          <Link href="/generator-size-calculator" className={navLink}>
            Generator Sizing
          </Link>
          <Link href="/watts-to-amps-calculator" className={navLink}>
            Watts to Amps
          </Link>
          <Link href="/ups-battery-backup-calculator" className={`${navLink} hidden lg:inline-flex`}>
            UPS Runtime
          </Link>
          <Link href="/calculators#sizing-guides" className={navLink}>
            Sizing Guides
          </Link>
          <Link
            href="/calculators"
            className={`inline-flex min-h-9 items-center rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700 whitespace-nowrap ${focus}`}
          >
            All Calculators
          </Link>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/calculators"
            className={`inline-flex min-h-9 items-center rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-900 whitespace-nowrap hover:bg-slate-100 ${focus}`}
          >
            Calculators
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 ${focus}`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="space-y-1">
            <span className="block px-3 py-1 text-sm font-semibold text-slate-600">
              Core calculators
            </span>
            <Link href="/generator-size-calculator" className={drawerLink}>
              Generator Size Calculator
            </Link>
            <Link href="/battery-capacity-calculator" className={drawerLink}>
              Battery Capacity Calculator
            </Link>
            <Link href="/watts-to-amps-calculator" className={drawerLink}>
              Watts to Amps Calculator
            </Link>
            <Link href="/electricity-use-calculator" className={drawerLink}>
              Electricity Usage Calculator
            </Link>
            <Link href="/ups-battery-backup-calculator" className={drawerLink}>
              UPS Battery Backup Runtime
            </Link>
            <Link href="/voltage-drop-calculator" className={drawerLink}>
              Voltage Drop Calculator
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1">
            <span className="block px-3 py-1 text-sm font-semibold text-slate-600">
              Guides and directory
            </span>
            <Link href="/calculators#sizing-guides" className={drawerLink}>
              Sizing Guides
            </Link>
            <Link href="/calculators" className={drawerLink}>
              All Calculators
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
