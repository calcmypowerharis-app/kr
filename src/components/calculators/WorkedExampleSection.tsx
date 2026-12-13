import React from "react";

export interface WorkedStep {
  stepNumber: number;
  title: string;
  calculation: string;
  explanation: string;
}

interface WorkedExampleSectionProps {
  title?: string;
  scenario: string;
  steps: WorkedStep[];
  conclusion: string;
}

export const WorkedExampleSection: React.FC<WorkedExampleSectionProps> = ({
  title = "Step-by-Step Worked Example",
  scenario,
  steps,
  conclusion,
}) => {
  return (
    <section className="bg-white rounded-lg border border-slate-200 p-5 md:p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">{title}</h2>

      {/* Scenario Overview */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-5 text-base text-slate-700 leading-relaxed">
        <span className="font-semibold text-slate-900">Example Scenario: </span>
        {scenario}
      </div>

      {/* Step by step list */}
      <div className="space-y-4 mb-6">
        {steps.map((s) => (
          <div
            key={s.stepNumber}
            className="flex items-start gap-3.5 p-4 rounded-lg border border-slate-200 bg-white"
          >
            <div className="w-7 h-7 rounded-full bg-slate-900 text-white font-semibold text-sm flex items-center justify-center shrink-0 mt-0.5">
              {s.stepNumber}
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="font-semibold text-slate-900 text-base">{s.title}</div>
              <div className="font-mono text-sm bg-slate-50 text-slate-900 border border-slate-200 py-1.5 px-3 rounded inline-block font-medium">
                {s.calculation}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{s.explanation}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Conclusion box */}
      <div className="p-4 bg-slate-50 border border-slate-200 border-l-4 border-l-blue-600 rounded-lg text-base text-slate-900 leading-relaxed">
        <span className="font-semibold">Result: </span>
        {conclusion}
      </div>
    </section>
  );
};
