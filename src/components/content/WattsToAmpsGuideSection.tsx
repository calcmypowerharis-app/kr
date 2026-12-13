import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { calculateWattsToAmps } from "@/lib/calculators/watts-to-amps";

function continuousAmps(watts: number, voltage: number) {
  const r = calculateWattsToAmps({ powerWatts: watts, voltage, currentType: "ac_single", powerFactor: 1 });
  return { amps: r.currentAmps.toFixed(2), design: r.continuousLoadRefAmps.toFixed(2) };
}

export const WattsToAmpsGuideSection: React.FC = () => {
  const heater = continuousAmps(1500, 120);
  const dryer = continuousAmps(2400, 240);
  const rvAc = calculateWattsToAmps({ powerWatts: 1800, voltage: 120, currentType: "ac_single", powerFactor: 0.85 });
  const rvAcUnity = calculateWattsToAmps({ powerWatts: 1800, voltage: 120, currentType: "ac_single", powerFactor: 1 });

  return (
    <section className="mt-16 pt-12 border-t border-slate-200 space-y-6 text-slate-800">
      <div className="space-y-3">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Choosing a Breaker and Wire From the Amps
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          Once you know the current, the breaker comes first and the wire follows from it.
        </p>
      </div>

      <ol className="space-y-4 list-decimal list-inside text-sm text-slate-700 leading-relaxed">
        <li>
          <strong>Multiply a continuous load by 1.25.</strong> A load is continuous if it runs 3 hours or more (NEC Article 100). A 1,500W heater on 120V draws {heater.amps} A, so the breaker basis is {heater.design} A.
        </li>
        <li>
          <strong>Round up to a standard breaker size.</strong> {heater.design} A calls for a 20A breaker. A 2,400W load on 240V draws {dryer.amps} A, which is {dryer.design} A with the 125% factor, so a 15A breaker is the smallest that fits.
        </li>
        <li>
          <strong>Match the copper wire to the breaker.</strong> NEC 240.4(D) pairs 14 AWG with 15A, 12 AWG with 20A, and 10 AWG with 30A for common branch circuits.
        </li>
        <li>
          <strong>Check long runs for voltage drop.</strong> A run over about 50 feet may need a larger wire than the breaker alone requires.
        </li>
      </ol>

      <div className="p-5 rounded-lg border border-slate-200 bg-white shadow-sm space-y-2">
        <h3 className="text-base font-bold text-slate-900">Motor loads draw more than watts divided by volts</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          A 1,800W air conditioner on 120V draws {rvAcUnity.currentAmps.toFixed(2)} A at PF 1.0 but {rvAc.currentAmps.toFixed(2)} A at PF 0.85. That is over a 15A breaker, so enter the nameplate power factor before choosing a circuit. When{" "}
          <Link href="/generator-size-calculator" className="font-semibold text-blue-700 hover:underline">
            estimating total backup generator capacity
          </Link>{" "}
          or{" "}
          <Link href="/inverter-size-calculator" className="font-semibold text-blue-700 hover:underline">
            sizing an inverter for your AC loads
          </Link>
          , start from running and surge watts.
        </p>
      </div>

      <div className="p-4 rounded-lg bg-white border border-slate-200 border-l-4 border-l-blue-600 text-sm text-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span>Need the other direction, from a 15A or 20A breaker to the watts it can carry?</span>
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
