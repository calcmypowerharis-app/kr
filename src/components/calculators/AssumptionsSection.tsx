import React from "react";

export interface AssumptionItem {
  parameter: string;
  defaultVal: string;
  realisticRange: string;
  impact: string;
}

interface AssumptionsSectionProps {
  title?: string;
  description: string;
  assumptions: AssumptionItem[];
  impactHeader?: string;
}

export const AssumptionsSection: React.FC<AssumptionsSectionProps> = ({
  title = "Calculation Assumptions & Real-World Variables",
  description,
  assumptions,
  impactHeader = "Practical Impact",
}) => {
  return (
    <section className="bg-white rounded-lg border border-slate-200 p-5 md:p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">{title}</h2>

      <p className="text-slate-700 text-base leading-relaxed mb-5">
        {description}
      </p>

      {/* Unified Responsive 4-Column Assumptions Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="min-w-full text-left text-xs md:text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700">
              <th className="py-3 px-3.5 font-semibold whitespace-nowrap">Parameter</th>
              <th className="py-3 px-3.5 font-semibold whitespace-nowrap">Model Default</th>
              <th className="py-3 px-3.5 font-semibold whitespace-nowrap">Typical Field Range</th>
              <th className="py-3 px-3.5 font-semibold min-w-[200px]">{impactHeader}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {assumptions.map((row, i) => (
              <tr key={i} className="">
                <td className="py-3 px-3.5 font-medium text-slate-900 whitespace-nowrap sm:whitespace-normal">{row.parameter}</td>
                <td className="py-3 px-3.5 font-mono text-slate-900 whitespace-nowrap">{row.defaultVal}</td>
                <td className="py-3 px-3.5 whitespace-nowrap sm:whitespace-normal">{row.realisticRange}</td>
                <td className="py-3 px-3.5 leading-relaxed">{row.impact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
