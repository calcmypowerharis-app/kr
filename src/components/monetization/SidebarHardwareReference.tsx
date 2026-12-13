import React from "react";
import { ExternalLink } from "lucide-react";
import { getAmazonSearchUrl, AMAZON_LINK_REL } from "@/config/affiliate";

export interface SidebarHardwareItem {
  title: string;
  subtitle: string;
  brands?: string;
  searchQuery: string;
}

interface SidebarHardwareReferenceProps {
  title?: string;
  subtitle?: string;
  items: SidebarHardwareItem[];
  className?: string;
}

export const SidebarHardwareReference: React.FC<SidebarHardwareReferenceProps> = ({
  title = "Hardware Reference",
  subtitle = "Equipment related to this calculation:",
  items,
  className = "",
}) => {
  return (
    <div className={`bg-slate-50 rounded-lg border border-slate-200 p-4 space-y-3.5 text-xs ${className}`}>
      <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
        <div className="text-sm font-semibold text-slate-900">
          <span>{title}</span>
        </div>
        <span className="text-xs font-medium text-slate-600">
          Amazon Associate
        </span>
      </div>

      {subtitle && <p className="text-slate-600 leading-normal">{subtitle}</p>}

      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const searchUrl = getAmazonSearchUrl(item.searchQuery);
          return (
            <a
              key={idx}
              href={searchUrl}
              target="_blank"
              rel={AMAZON_LINK_REL}
              className="group block p-3 rounded-lg border border-slate-200 bg-white hover:border-slate-400 transition text-xs font-medium text-slate-800"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </div>
                  {item.brands && (
                    <div className="text-xs text-slate-600 font-medium mt-0.5">
                      {item.brands}
                    </div>
                  )}
                  <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {item.subtitle}
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 shrink-0 ml-1 mt-0.5" />
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-600 font-medium">Related hardware</span>
                <span className="font-semibold text-white bg-slate-900 group-hover:bg-slate-800 px-2.5 py-1 rounded-lg transition inline-flex items-center gap-1">
                  <span>Shop Amazon</span>
                  <span>&rarr;</span>
                </span>
              </div>
            </a>
          );
        })}
      </div>

      <p className="text-xs text-slate-600 pt-1 border-t border-slate-200 text-center">
        As an Amazon Associate, CalcMyPower earns from qualifying purchases.
      </p>
    </div>
  );
};
