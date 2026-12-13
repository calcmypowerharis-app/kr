import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  const lnk =
    "inline-flex min-h-6 items-center rounded text-slate-300 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="space-y-3">
            <p className="text-lg font-semibold text-white">CalcMyPower.com</p>
            <p className="text-sm leading-relaxed text-slate-300">
              Electrical, battery backup, solar and generator calculators for US homeowners and installers, with formulas and assumptions shown.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white mb-3">Calculators</h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/#size-generator" className={lnk}>
                  Size a generator
                </Link>
              </li>
              <li>
                <Link href="/#battery-backup" className={lnk}>
                  Battery and backup run time
                </Link>
              </li>
              <li>
                <Link href="/#solar-system" className={lnk}>
                  Solar system
                </Link>
              </li>
              <li>
                <Link href="/#wire-breakers" className={lnk}>
                  Wire, breakers and conversions
                </Link>
              </li>
              <li>
                <Link href="/#electricity-cost" className={lnk}>
                  Electricity cost
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/calculators" className={lnk}>
                  All 15 calculators
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white mb-3">Sizing guides</h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/what-size-generator-do-i-need-for-my-house" className={lnk}>
                  Whole-House Generator Sizing
                </Link>
              </li>
              <li>
                <Link href="/solar-panels-series-vs-parallel" className={lnk}>
                  Solar Wiring: Series vs. Parallel
                </Link>
              </li>
              <li>
                <Link href="/how-long-will-a-100ah-battery-last" className={lnk}>
                  How Long a 100Ah Battery Lasts
                </Link>
              </li>
              <li>
                <Link href="/how-many-watts-can-a-15-amp-or-20-amp-circuit-handle" className={lnk}>
                  Watts on a 15A or 20A Circuit
                </Link>
              </li>
              <li>
                <Link href="/what-does-ah-mean-on-a-battery" className={lnk}>
                  Amp-Hours vs. Watt-Hours
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/#field-guides" className={lnk}>
                  All 10 guides
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white mb-3">About</h2>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/about" className={lnk}>
                  About CalcMyPower
                </Link>
              </li>
              <li>
                <Link href="/about#methodology" className={lnk}>
                  Calculation methodology
                </Link>
              </li>
              <li>
                <Link href="/contact" className={lnk}>
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/embed" className={lnk}>
                  Embed Calculator
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={lnk}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={lnk}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-sm text-slate-400 space-y-3 leading-relaxed">
          <p>
            Results are estimates based on published electrical formulas, manufacturer specifications and NEC (NFPA 70) continuous-load guidance. Consult a licensed electrician or engineer before wiring, panel changes or equipment installation.
          </p>
          <p>
            &copy; {new Date().getFullYear()} CalcMyPower. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
