import React from "react";
import { Sun } from "lucide-react";

export const SolarChargeControllerGuideSection: React.FC = () => {
  return (
    <section className="mt-16 pt-12 border-t border-slate-200 space-y-10 text-slate-800">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-wider">
          <Sun className="w-3.5 h-3.5" />
          <span>NEC 690.7 and 690.8 basics</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          MPPT vs. PWM and Cold-Weather Voc
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          A controller has two limits that matter: output amps and maximum input voltage. Amps depend on array power and battery voltage. Input voltage depends on how cold your site gets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-indigo-200 bg-indigo-50/40 space-y-3">
          <h3 className="text-lg font-bold text-slate-900">MPPT</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            A DC-to-DC converter that steps higher array voltage down to battery voltage and raises current to match. It accepts strings well above battery voltage.
          </p>
          <ul className="text-sm text-slate-700 space-y-1.5 pt-1">
            <li>Allows longer series strings and thinner wire from the roof.</li>
            <li>Usually the better choice above roughly 200 W.</li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-3">
          <h3 className="text-lg font-bold text-slate-900">PWM</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            A switch that ties the array to the battery. Panel voltage is pulled down to battery voltage, so the extra voltage is not converted into current.
          </p>
          <ul className="text-sm text-slate-700 space-y-1.5 pt-1">
            <li>Low cost for small 12V systems.</li>
            <li>Needs panels whose nominal voltage matches the battery.</li>
          </ul>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900">
          NEC Table 690.7 temperature factors
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Panel voltage rises as temperature falls. When a datasheet coefficient is not available, NEC 690.7 lets you apply a multiplier by lowest expected ambient temperature. The example uses two 40V Voc panels in series (80V at STC).
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
          <table className="min-w-full text-xs sm:text-sm text-left divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-700 font-bold">
              <tr>
                <th className="py-3 px-4">Lowest ambient (°F)</th>
                <th className="py-3 px-4">Lowest ambient (°C)</th>
                <th className="py-3 px-4">Multiplier</th>
                <th className="py-3 px-4">Cold Voc, two panels in series</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-900">68°F to 77°F</td>
                <td className="py-2.5 px-4">20°C to 25°C</td>
                <td className="py-2.5 px-4 font-mono font-bold">1.02</td>
                <td className="py-2.5 px-4 font-mono">81.6V</td>
              </tr>
              <tr className="bg-slate-50/50">
                <td className="py-2.5 px-4 font-semibold text-slate-900">32°F to 40°F</td>
                <td className="py-2.5 px-4">0°C to 4°C</td>
                <td className="py-2.5 px-4 font-mono font-bold">1.10</td>
                <td className="py-2.5 px-4 font-mono">88.0V</td>
              </tr>
              <tr>
                <td className="py-2.5 px-4 font-semibold text-slate-900">5°F to 13°F</td>
                <td className="py-2.5 px-4">-15°C to -11°C</td>
                <td className="py-2.5 px-4 font-mono font-bold">1.16</td>
                <td className="py-2.5 px-4 font-mono">92.8V</td>
              </tr>
              <tr className="bg-slate-50/50">
                <td className="py-2.5 px-4 font-semibold text-slate-900">-13°F to -5°F</td>
                <td className="py-2.5 px-4">-25°C to -21°C</td>
                <td className="py-2.5 px-4 font-mono font-bold text-rose-700">1.20</td>
                <td className="py-2.5 px-4 font-mono text-rose-700 font-semibold">96.0V (a 150V controller leaves margin)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
