import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface RelatedTool {
  title: string;
  description: string;
  href: string;
  category: string;
}

interface RelatedCalculatorsProps {
  calculators: RelatedTool[];
}

export const RelatedCalculators: React.FC<RelatedCalculatorsProps> = ({
  calculators,
}) => {
  return (
    <section className="bg-white rounded-lg border border-slate-200 p-5 md:p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">
        Related Electrical & Solar Calculators
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {calculators.map((calc, i) => (
          <Link
            key={i}
            href={calc.href}
            className="group block p-4 rounded-lg border border-slate-200 hover:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition bg-white"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-slate-600">
                {calc.category}
              </span>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-700 transition" />
            </div>
            <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700 transition">
              {calc.title}
            </h3>
            <p className="text-sm text-slate-700 mt-1 leading-normal">
              {calc.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};
