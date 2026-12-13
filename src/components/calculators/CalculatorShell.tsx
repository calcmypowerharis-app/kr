"use client";

import React from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { formatEditorialDate, getCalculatorBySlug } from "@/lib/seo/registry";
import { RecommendedHardwareBox } from "@/components/monetization/RecommendedHardwareBox";
import { FieldNotesCallout } from "@/components/calculators/FieldNotesCallout";
import { isHighIntentAffiliateSlug } from "@/config/affiliate";

interface CalculatorShellProps {
  title: string;
  badge?: string;
  description: string;
  category: string;
  lastUpdated?: string;
  calculatorSlug?: string;
  controllerType?: "mppt" | "pwm";
  onReset?: () => void;
  inputSection: React.ReactNode;
  resultSection: React.ReactNode;
  children?: React.ReactNode;
}

export const CalculatorShell: React.FC<CalculatorShellProps> = ({
  title,
  badge = "Interactive Tool",
  description,
  category,
  lastUpdated,
  calculatorSlug,
  controllerType,
  onReset,
  inputSection,
  resultSection,
  children,
}) => {
  const registryEntry = calculatorSlug ? getCalculatorBySlug(calculatorSlug) : undefined;
  const rawDate = lastUpdated ?? registryEntry?.lastModified;
  const displayDate = rawDate ? formatEditorialDate(rawDate) : null;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-10">
      {/* Top Header & Visible Breadcrumb Navigation */}
      <header className="space-y-3">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600"
        >
          <Link href="/" className="hover:text-blue-700 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/calculators" className="hover:text-blue-600 transition">
            Calculators
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-800 font-semibold truncate">{title}</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
          {title}
        </h1>

        <p className="text-base md:text-lg text-slate-600 max-w-3xl leading-relaxed">
          {description}
        </p>

        {displayDate && (
          <p className="text-xs text-slate-600 pt-0.5">Updated {displayDate}</p>
        )}
      </header>

      {/* Main Interactive Calculation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Inputs & Controls (7 cols on lg) */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-5 md:p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-semibold text-slate-900">Input Parameters</h2>
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 min-h-6 py-1 px-1 text-sm font-medium text-slate-700 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded transition"
                title="Reset to default values"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            )}
          </div>

          {inputSection}

          {/* Mobile Jump Button: Fast navigation to result & matched gear */}
          <div className="lg:hidden pt-3 border-t border-slate-100">
            <a
              href="#calculator-result"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold min-h-[44px] py-2.5 px-4 rounded-lg text-sm flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 transition"
            >
              <span>View Calculated Result &amp; Matched Gear</span>
              <span aria-hidden="true">&darr;</span>
            </a>
          </div>
        </div>

        {/* Right Column: Output / Result Card (5 cols on lg) */}
        <div id="calculator-result" className="lg:col-span-5 sticky top-6 space-y-6 scroll-mt-20">
          {resultSection}
        </div>
      </div>

      {/* Practical Engineering Field Notes Callout */}
      <FieldNotesCallout calculatorSlug={calculatorSlug} />

      {/* Recommended Equipment & Hardware Box (high-intent calculators only) */}
      {isHighIntentAffiliateSlug(calculatorSlug) && (
        <RecommendedHardwareBox calculatorSlug={calculatorSlug} controllerType={controllerType} />
      )}

      {/* Supporting Sections (Methodology, Worked Example, Assumptions, FAQ, Disclaimer, Related Tools) */}
      {children && <div className="space-y-8 pt-4">{children}</div>}
    </div>
  );
};
