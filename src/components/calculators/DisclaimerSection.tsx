import React from "react";

interface DisclaimerSectionProps {
  title?: string;
  points?: string[];
}

export const DisclaimerSection: React.FC<DisclaimerSectionProps> = ({
  title = "Electrical Safety & Engineering Disclaimer",
  points = [
    "This calculator provides theoretical run-time estimates based on constant nominal power consumption and manufacturer standard capacity ratings.",
    "Actual runtime will vary based on battery state-of-health (SoH), ambient operating temperature, surge/startup inductive loads (compressors, motors), and inverter quiescent idle current.",
    "High DC current draws create substantial fire risks if undersized wire gauge or incorrect fuse ratings are installed. Always consult the National Electrical Code (NEC Article 480 / 706) and local regulations.",
    "For critical life-support, medical equipment, or high-availability data infrastructure, consult a licensed electrical engineer or certified installer before relying on backup sizing.",
  ],
}) => {
  return (
    <section className="bg-slate-50 border border-slate-200 rounded-lg p-5 md:p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-3">{title}</h2>
      <ul className="list-disc list-inside space-y-2 text-sm text-slate-700 leading-relaxed">
        {points.map((p, idx) => (
          <li key={idx}>{p}</li>
        ))}
      </ul>
    </section>
  );
};
