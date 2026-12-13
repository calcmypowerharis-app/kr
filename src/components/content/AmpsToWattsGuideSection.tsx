import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { calculateAmpsToWatts } from "@/lib/calculators/amps-to-watts";

function wattsAt(amps: number, voltage: number, pf = 1, currentType: "ac_single" | "dc" = "ac_single") {
  const r = calculateAmpsToWatts({ currentAmps: amps, voltage, currentType, powerFactor: pf });
  return { peak: r.formattedWatts, continuous: r.formattedContinuousWattsRef, kw: r.formattedKw };
}

export const AmpsToWattsGuideSection: React.FC = () => {
  const c15 = wattsAt(15, 120);
  const c20 = wattsAt(20, 120);
  const c30 = wattsAt(30, 240);
  const c50 = wattsAt(50, 240);
  const panel = wattsAt(200, 240);
  const dc = wattsAt(10, 12, 1, "dc");
  const motor = wattsAt(10, 120, 0.85);
  const resistive = wattsAt(10, 120);

  return (
    <section className="mt-16 pt-12 border-t border-slate-200 space-y-6 text-slate-800">
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          What a Breaker Can Deliver
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          Most breaker questions are one multiplication. Each example below shows the full rating and the 80% limit for loads that run 3 hours or more.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-lg border border-slate-200 bg-white shadow-sm space-y-2">
          <h3 className="text-base font-bold text-slate-900">15A at 120V</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {c15.peak} at the full rating and {c15.continuous} continuous. This is the standard bedroom and living room circuit.
          </p>
        </div>
        <div className="p-5 rounded-lg border border-slate-200 bg-white shadow-sm space-y-2">
          <h3 className="text-base font-bold text-slate-900">20A at 120V</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {c20.peak} at the full rating and {c20.continuous} continuous. Kitchen and workshop circuits use 12 AWG copper.
          </p>
        </div>
        <div className="p-5 rounded-lg border border-slate-200 bg-white shadow-sm space-y-2">
          <h3 className="text-base font-bold text-slate-900">30A at 240V</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {c30.peak} at the full rating and {c30.continuous} continuous. Electric dryers and some water heaters use this circuit.
          </p>
        </div>
        <div className="p-5 rounded-lg border border-slate-200 bg-white shadow-sm space-y-2">
          <h3 className="text-base font-bold text-slate-900">50A at 240V</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {c50.peak} at the full rating and {c50.continuous} continuous. Electric ranges and Level 2 EV charging circuits commonly use this size, and an EV charger is a continuous load.
          </p>
        </div>
        <div className="p-5 rounded-lg border border-slate-200 bg-white shadow-sm space-y-2">
          <h3 className="text-base font-bold text-slate-900">10A at 12V DC</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {dc.peak} only. Low-voltage circuits carry little power per amp, which is why a 1,200 watt load on 12V needs about 100 amps and heavy cable.
          </p>
        </div>
        <div className="p-5 rounded-lg border border-slate-200 bg-white shadow-sm space-y-2">
          <h3 className="text-base font-bold text-slate-900">200A service at 240V</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {panel.peak} ({panel.kw}) is the theoretical ceiling. Real service sizing uses the NEC Article 220 load calculation with demand factors, not this multiplication.
          </p>
        </div>
      </div>

      <div className="p-5 rounded-lg border border-slate-200 bg-white shadow-sm space-y-2">
        <h3 className="text-base font-bold text-slate-900">Why power factor changes the answer</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          A resistive heater drawing 10A at 120V uses {resistive.peak}. A motor drawing the same 10A at PF 0.85 does {motor.peak} of real work, though the wiring still carries the full current. Once you have each appliance&apos;s wattage, use it when{" "}
          <Link href="/generator-size-calculator" className="font-semibold text-blue-700 hover:underline">
            adding up watts to size a generator
          </Link>{" "}
          or{" "}
          <Link href="/inverter-size-calculator" className="font-semibold text-blue-700 hover:underline">
            selecting an inverter rating
          </Link>
          .
        </p>
      </div>

      <div className="p-4 rounded-lg bg-white border border-slate-200 border-l-4 border-l-blue-600 text-sm text-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span>Tripping a breaker or planning a new circuit? Wire gauge and trip behavior are covered in the circuit guide.</span>
        <Link
          href="/how-many-watts-can-a-15-amp-or-20-amp-circuit-handle"
          className="font-bold text-blue-700 hover:text-blue-900 underline inline-flex items-center gap-1 shrink-0"
        >
          <span>How many watts a 15 or 20 amp circuit can handle</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};
