import React from "react";

export const ContinuousPowerGuideSection: React.FC = () => {
  return (
    <section className="space-y-4 border-t border-slate-200 pt-8 text-slate-700">
      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
        Standby vs. Continuous Power Ratings
      </h2>
      <p>
        ISO 8528-1 defines duty ratings for engine-driven generators. Home standby units carry the emergency standby rating, which is built for occasional outages rather than weeks of running.
      </p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
        <table className="min-w-full text-xs sm:text-sm text-left divide-y divide-slate-200">
          <thead className="bg-slate-50 text-slate-700 font-bold">
            <tr>
              <th className="py-3 px-4">Rating</th>
              <th className="py-3 px-4">Annual Hours</th>
              <th className="py-3 px-4">Average Load</th>
              <th className="py-3 px-4">Typical Use</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            <tr>
              <td className="py-2.5 px-4 font-bold text-slate-900">Emergency Standby (ESP)</td>
              <td className="py-2.5 px-4 font-mono">Up to 200</td>
              <td className="py-2.5 px-4 font-mono">70% max</td>
              <td className="py-2.5 px-4">Home backup during utility outages</td>
            </tr>
            <tr>
              <td className="py-2.5 px-4 font-bold text-slate-900">Prime Power (PRP)</td>
              <td className="py-2.5 px-4 font-mono">Unlimited</td>
              <td className="py-2.5 px-4 font-mono">70% max</td>
              <td className="py-2.5 px-4">Off-grid primary power with variable loads</td>
            </tr>
            <tr>
              <td className="py-2.5 px-4 font-bold text-slate-900">Continuous Power (COP)</td>
              <td className="py-2.5 px-4 font-mono">Unlimited</td>
              <td className="py-2.5 px-4 font-mono">100% constant</td>
              <td className="py-2.5 px-4">Baseload and island utility power</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Residential standby engines usually run at 3,600 RPM, while commercial continuous-duty sets often run at 1,800 RPM with less wear. For a multi-day outage, check the manual for oil change intervals, which are often 50 to 100 hours, and stock oil, filters, and spark plugs.
      </p>
    </section>
  );
};
