import React from "react";

interface FormulaVariable {
  symbol: string;
  name: string;
  unit: string;
  description: string;
}

interface FormulaSectionProps {
  title?: string;
  formulaDisplay: string;
  description: string;
  variables: FormulaVariable[];
  notes?: string[];
}

export const FormulaSection: React.FC<FormulaSectionProps> = ({
  title = "Calculation Methodology & Formula",
  formulaDisplay,
  description,
  variables,
  notes = [],
}) => {
  return (
    <section className="bg-white rounded-lg border border-slate-200 p-5 md:p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">{title}</h2>

      <p className="text-slate-700 text-base leading-relaxed mb-5">
        {description}
      </p>

      {/* Formula Code / Display Box */}
      <div className="bg-slate-50 text-slate-900 font-mono text-sm md:text-base p-4 rounded-lg border border-slate-200 mb-6 overflow-x-auto">
        <div className="text-xs font-medium text-slate-600 mb-1">Formula</div>
        <div className="font-semibold text-slate-900">{formulaDisplay}</div>
      </div>

      {/* Variables Definition List */}
      <div className="space-y-3 mb-6">
        <h3 className="text-base font-semibold text-slate-900">
          Variables &amp; Constants
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {variables.map((v, i) => (
            <div
              key={i}
              className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm"
            >
              <div className="font-semibold text-slate-900 flex items-center justify-between">
                <span>{v.name}</span>
                <code className="text-xs font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-900 font-semibold">
                  {v.symbol} ({v.unit})
                </code>
              </div>
              <div className="text-sm text-slate-700 mt-1 leading-normal">
                {v.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Engineering Notes */}
      {notes.length > 0 && (
        <div className="border-t border-slate-200 pt-4">
          <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
            {notes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
