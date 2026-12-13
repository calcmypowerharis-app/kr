"use client";

import React, { useState, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { getAmazonSearchUrl, AMAZON_LINK_REL } from "@/config/affiliate";
import {
  getHardwareClusterForSlug,
} from "@/lib/monetization/hardware-catalog";
import { HardwareIcon } from "@/components/monetization/HardwareIcons";

interface RecommendedHardwareBoxProps {
  calculatorSlug?: string;
  controllerType?: "mppt" | "pwm";
}

export const RecommendedHardwareBox: React.FC<RecommendedHardwareBoxProps> = ({
  calculatorSlug,
  controllerType,
}) => {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const cluster = getHardwareClusterForSlug(calculatorSlug, { controllerType });

  if (!isMounted) return null;

  return (
    <section className="bg-white rounded-lg border border-slate-200 p-4 md:p-6 space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900">
              {cluster.clusterTitle}
            </h3>
            <p className="text-xs md:text-sm text-slate-600 mt-0.5">
              {cluster.subtitle}
            </p>
          </div>
        </div>
        <p className="text-xs font-medium text-slate-600 self-start sm:self-auto">
          Recommended Hardware Sizing
        </p>
      </div>

      {/* Wirecutter / Buyer's Guide Product Cards */}
      <div className={`grid grid-cols-1 ${cluster.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"} gap-5`}>
        {cluster.items.map((item) => {
          const searchUrl = getAmazonSearchUrl(item.searchQuery);
          return (
            <div
              key={item.id}
              className="relative flex flex-col justify-between rounded-lg border border-slate-200 bg-white hover:border-slate-400 transition overflow-hidden group"
            >
              {/* Category label (plain text) */}
              <p className="pt-3 px-4 text-xs font-medium text-slate-600">
                {item.badge}
              </p>

              {/* Product Visual Showcase Header with Polish */}
              <div className="my-3 mx-4 p-2 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center relative overflow-hidden">
                <HardwareIcon name={item.iconName} className="w-full h-28 max-w-[200px]" />
              </div>

              {/* Product Info & Specs */}
              <div className="px-5 pb-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-600">
                      {item.brand}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {item.priceTier}
                    </span>
                  </div>

                  <h4 className="text-base font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* 3 Checkmarked Spec Bullets */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  {item.specs.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <span aria-hidden="true" className="text-slate-400">&bull;</span>
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Full-width Amazon CTA button */}
                <div className="pt-2">
                  <a
                    href={searchUrl}
                    target="_blank"
                    rel={AMAZON_LINK_REL}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <span>Check Price on Amazon</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FTC Associate Micro-Disclosure */}
      <div className="pt-2 border-t border-slate-200 text-xs text-slate-600 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          As an Amazon Associate, CalcMyPower earns from qualifying purchases. Pricing and availability subject to change.
        </p>
      </div>
    </section>
  );
};
