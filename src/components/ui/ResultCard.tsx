import React from "react";
import { AlertTriangle } from "lucide-react";

interface StatItem {
  label: string;
  value: string | number;
  unit?: string;
  subtext?: string;
}

interface ResultCardProps {
  primaryTitle: string;
  primaryValue: string;
  primarySubtext?: string;
  stats: StatItem[];
  warnings?: string[];
  batteryNote?: string;
  icon?: "clock" | "zap" | "plug";
  hardwareMatchBar?: React.ReactNode;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  primaryTitle,
  primaryValue,
  primarySubtext,
  stats,
  warnings = [],
  batteryNote,
  hardwareMatchBar,
}) => {
  return (
    <div className="bg-white text-slate-900 rounded-lg border border-slate-200 overflow-hidden">
      <div className="p-5 md:p-6 border-b border-slate-200 border-l-4 border-l-blue-600">
        <div className="text-sm font-semibold text-slate-700 mb-1">
          {primaryTitle}
        </div>
        <div className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-none">
          {primaryValue}
        </div>
        {primarySubtext && (
          <p className="text-slate-600 text-sm mt-2">{primarySubtext}</p>
        )}
      </div>

      <div className="p-5 grid grid-cols-2 gap-3 bg-slate-50">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="p-3 rounded-lg bg-white border border-slate-200"
          >
            <div className="text-xs font-medium text-slate-600 mb-1">
              {stat.label}
            </div>
            <div className="text-lg font-semibold text-slate-900 flex items-baseline gap-1">
              <span>{stat.value}</span>
              {stat.unit && (
                <span className="text-xs font-normal text-slate-600">{stat.unit}</span>
              )}
            </div>
            {stat.subtext && (
              <div className="text-xs text-slate-600 mt-0.5">{stat.subtext}</div>
            )}
          </div>
        ))}
      </div>

      {warnings.length > 0 && (
        <div className="p-4 bg-amber-50 border-t border-amber-200">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              {warnings.map((w, idx) => (
                <p key={idx} className="text-sm text-amber-900 leading-relaxed">
                  {w}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {batteryNote && (
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-sm text-slate-700">
          {batteryNote}
        </div>
      )}

      {hardwareMatchBar}
    </div>
  );
};
