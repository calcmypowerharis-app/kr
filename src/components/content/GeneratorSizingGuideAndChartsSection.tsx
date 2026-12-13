import React from "react";
import { APPLIANCE_WATTAGE_DATA } from "@/lib/calculators/generator-wattage-chart";
import { GENERATOR_AMPERAGE_CHART_DATA } from "@/lib/calculators/generator-amperage";

const REFERENCE_APPLIANCE_IDS = [
  "microwave-oven",
  "gas-furnace-blower",
  "window-ac-12k",
  "central-ac-3ton",
  "space-heater-1500w",
  "water-heater-electric",
  "well-pump-half-hp",
  "sump-pump-half-hp",
  "garage-door-opener",
  "cpap-machine-humidifier",
];

const REFERENCE_GENERATOR_WATTS = [2000, 3500, 5000, 7500, 10000, 12000, 20000, 24000];

export const GeneratorSizingGuideAndChartsSection: React.FC = () => {
  const applianceRows = REFERENCE_APPLIANCE_IDS.map((id) =>
    APPLIANCE_WATTAGE_DATA.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const generatorRows = GENERATOR_AMPERAGE_CHART_DATA.filter((row) =>
    REFERENCE_GENERATOR_WATTS.includes(row.watts)
  );

  return (
    <section className="mt-16 pt-12 border-t border-slate-200 space-y-10 text-slate-800">
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Reference Charts: Appliance Wattage and Generator Amperage
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          Use these typical values when a nameplate is not handy. Motors need two to four times their running watts for 1 to 3 seconds at startup.
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold text-slate-900">Starting and Running Watts for Larger Loads</h3>
        <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
          <table className="min-w-full text-xs sm:text-sm text-left divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-700 font-bold">
              <tr>
                <th className="py-3 px-4">Appliance</th>
                <th className="py-3 px-4">Running</th>
                <th className="py-3 px-4">Starting</th>
                <th className="py-3 px-4">Surge Delta</th>
                <th className="py-3 px-4">Voltage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {applianceRows.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-2.5 px-4 font-semibold text-slate-900">{item.name}</td>
                  <td className="py-2.5 px-4 font-mono font-medium">{item.runningWatts}W</td>
                  <td className="py-2.5 px-4 font-mono text-amber-700 font-semibold">{item.startingWatts}W</td>
                  <td className="py-2.5 px-4 font-mono text-slate-500">+{item.surgeDelta}W</td>
                  <td className="py-2.5 px-4 text-xs font-semibold text-slate-600">{item.typicalVoltage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold text-slate-900">Generator Amperage by Size</h3>
        <p className="text-xs sm:text-sm text-slate-600">
          Amps at 120V and 240V, with the 80 percent continuous limit for 240V circuits.
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
          <table className="min-w-full text-xs sm:text-sm text-left divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-700 font-bold">
              <tr>
                <th className="py-3 px-4">Generator Size</th>
                <th className="py-3 px-4">120V Current</th>
                <th className="py-3 px-4">240V Current</th>
                <th className="py-3 px-4">80% Limit (240V)</th>
                <th className="py-3 px-4">Typical Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {generatorRows.map((row) => (
                <tr key={row.watts} className="hover:bg-slate-50/70 transition">
                  <td className="py-2.5 px-4 font-bold text-slate-900 font-mono">
                    {row.watts.toLocaleString()}W ({row.kw} kW)
                  </td>
                  <td className="py-2.5 px-4 font-mono">{row.ratedAmps120V}A</td>
                  <td className="py-2.5 px-4 font-mono font-semibold text-blue-700">
                    {row.ratedAmps240V > 0 ? `${row.ratedAmps240V}A` : "N/A (120V)"}
                  </td>
                  <td className="py-2.5 px-4 font-mono text-emerald-700 font-semibold">
                    {row.continuousAmps240V > 0 ? `${row.continuousAmps240V}A` : "N/A"}
                  </td>
                  <td className="py-2.5 px-4 text-xs text-slate-600 font-medium">{row.commonApplications}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          A 240V generator has two 120V legs. Loading one leg too heavily can trip its breaker even when total watts look fine, so spread 120V loads across both legs. Connecting to house wiring requires a transfer switch or interlock under NEC Article 702.
        </p>
      </div>
    </section>
  );
};
