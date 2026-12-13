import React from "react";
import Link from "next/link";
import {
  PRESET_APPLIANCE_LIBRARY,
  calculateApplianceEnergy,
} from "@/lib/calculators/electricity-use";

const REFERENCE_RATE = 0.16;

const REFERENCE_ROWS: { id: string; label: string }[] = [
  { id: "central_ac", label: "Central air conditioner (3-ton)" },
  { id: "water_heater", label: "Electric storage water heater" },
  { id: "space_heater", label: "Portable space heater" },
  { id: "desktop_computer", label: "Desktop computer and monitors" },
  { id: "refrigerator", label: "Refrigerator" },
  { id: "coffee_maker", label: "Drip coffee maker" },
  { id: "microwave", label: "Microwave oven" },
  { id: "tv_led", label: "LED television (55 to 65 inch)" },
  { id: "laptop_computer", label: "Laptop" },
  { id: "ceiling_fan", label: "Ceiling fan" },
  { id: "led_lighting", label: "LED lighting (six fixtures)" },
  { id: "wifi_router", label: "Wi-Fi router and modem" },
];

const referenceData = REFERENCE_ROWS.flatMap(({ id, label }) => {
  const preset = PRESET_APPLIANCE_LIBRARY.find((p) => p.id === id);
  if (!preset) return [];
  const result = calculateApplianceEnergy(
    {
      id: preset.id,
      name: label,
      watts: preset.defaultWatts,
      hoursPerDay: preset.defaultHoursPerDay,
      dutyCycle: preset.defaultDutyCycle,
      quantity: preset.defaultQuantity,
    },
    30,
    REFERENCE_RATE
  );
  const duty =
    preset.defaultDutyCycle < 1
      ? ` at ${Math.round(preset.defaultDutyCycle * 100)}% duty cycle`
      : "";
  return [{ label, preset, result, duty }];
});

export const ElectricityUsageGuideSection: React.FC = () => {
  return (
    <section className="mt-16 pt-12 border-t border-slate-200 space-y-10 text-slate-800">
      <div className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          How Many kWh Do Common Appliances Use?
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          Typical estimates for a 30-day month. Each row uses the starting wattage and daily hours
          from the calculator, and cost assumes $0.16 per kWh. Your appliances and habits will differ.
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm bg-white">
        <table className="min-w-full text-xs sm:text-sm text-left divide-y divide-slate-200">
          <thead className="bg-slate-50 text-slate-700 font-bold">
            <tr>
              <th className="py-3 px-4">Appliance</th>
              <th className="py-3 px-4">Watts</th>
              <th className="py-3 px-4">Hours per day</th>
              <th className="py-3 px-4">kWh per day</th>
              <th className="py-3 px-4">kWh per month</th>
              <th className="py-3 px-4">Cost per month</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {referenceData.map(({ label, preset, result, duty }, i) => (
              <tr key={preset.id} className={i % 2 === 1 ? "bg-slate-50/50" : undefined}>
                <td className="py-2.5 px-4 font-semibold text-slate-900">{label}</td>
                <td className="py-2.5 px-4 font-mono">{preset.defaultWatts.toLocaleString("en-US")} W</td>
                <td className="py-2.5 px-4">
                  {preset.defaultHoursPerDay}
                  {duty}
                </td>
                <td className="py-2.5 px-4 font-mono">{result.dailyKwh.toFixed(2)}</td>
                <td className="py-2.5 px-4 font-mono">{result.monthlyKwh.toFixed(1)}</td>
                <td className="py-2.5 px-4 font-mono text-emerald-700 font-semibold">
                  ${(result.estimatedCostMonthly ?? 0).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg border border-slate-200 bg-white space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>Cycling loads</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            A refrigerator compressor does not run all day. It cycles with room temperature and door
            openings, so apply a duty cycle instead of multiplying nameplate watts by 24 hours.
          </p>
        </div>

        <div className="p-6 rounded-lg border border-slate-200 bg-white space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span>Standby power</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Devices that are switched off but plugged in still draw power for clocks, remotes, and
            network links. The US Department of Energy puts this standby load at roughly 5% to 10% of
            household electricity.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-lg bg-white border border-slate-200 border-l-4 border-l-blue-600 space-y-3">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <span>Where to find real wattage</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Use the nameplate for a maximum. If only volts and amps are printed, multiply them to get
          watts. A plug-in meter such as a Kill A Watt shows actual kWh over 24 to 48 hours.
        </p>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Once you know your daily kWh, you can move on to{" "}
          <Link href="/solar-system-size-calculator" className="font-semibold text-blue-700 hover:underline">
            sizing a solar array from your daily kWh
          </Link>{" "}
          or{" "}
          <Link href="/battery-capacity-calculator" className="font-semibold text-blue-700 hover:underline">
            calculating backup battery amp-hours for your loads
          </Link>
          .
        </p>
      </div>
    </section>
  );
};
