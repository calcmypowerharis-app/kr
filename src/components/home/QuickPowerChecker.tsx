"use client";

import React, { useState, useId } from "react";
import Link from "next/link";
import {
  continuousLoadMinimumBreakerAmps,
  nextStandardBreakerAmps,
} from "@/lib/units";

interface ApplianceSurgeData {
  name: string;
  runningWatts: number;
  surgeWatts: number;
  category: string;
  notes: string;
}

const COMMON_APPLIANCES: ApplianceSurgeData[] = [
  {
    name: "Residential Refrigerator",
    runningWatts: 150,
    surgeWatts: 1200,
    category: "Kitchen & Food",
    notes: "Compressor inrush surge lasts 1 to 3 seconds during start.",
  },
  {
    name: "1/2 HP Deep Well Pump (240V)",
    runningWatts: 1050,
    surgeWatts: 3800,
    category: "Water & Plumbing",
    notes: "Requires 240V generator service and high inductive surge headroom.",
  },
  {
    name: "1/3 HP Submersible Sump Pump",
    runningWatts: 800,
    surgeWatts: 2400,
    category: "Water & Plumbing",
    notes: "Frequent cyclic cycling during heavy stormwater surges.",
  },
  {
    name: "13,500 BTU RV Rooftop Air Conditioner",
    runningWatts: 1550,
    surgeWatts: 3300,
    category: "HVAC & Cooling",
    notes: "Locked rotor amps (LRA) can be cut ~65% with a soft-start kit.",
  },
  {
    name: "Gas Furnace Blower Motor (1/2 HP)",
    runningWatts: 600,
    surgeWatts: 1800,
    category: "Heating & Air",
    notes: "Essential for winter outages; requires clean sine wave power.",
  },
  {
    name: "Countertop Microwave (1,000W Output)",
    runningWatts: 1450,
    surgeWatts: 1450,
    category: "Kitchen & Cooking",
    notes: "Input draw is ~1.45x magnetron cooking power. No motor surge delta.",
  },
];

export function QuickPowerChecker() {
  const [activeTab, setActiveTab] = useState<"converter" | "runtime" | "surge">(
    "converter"
  );

  // Tab 1: Watts <-> Amps state
  const [convVolts, setConvVolts] = useState<number>(120);
  const [convWatts, setConvWatts] = useState<number>(1500);
  const [convAmps, setConvAmps] = useState<number>(12.5);

  const minBreakerAmps = continuousLoadMinimumBreakerAmps(convAmps);
  const standardBreakerAmps = nextStandardBreakerAmps(minBreakerAmps);

  const handleWattsChange = (val: number) => {
    setConvWatts(val);
    const calculatedAmps = convVolts > 0 ? Number((val / convVolts).toFixed(2)) : 0;
    setConvAmps(calculatedAmps);
  };

  const handleAmpsChange = (val: number) => {
    setConvAmps(val);
    const calculatedWatts = Number((val * convVolts).toFixed(1));
    setConvWatts(calculatedWatts);
  };

  const handleVoltsChange = (newVolts: number) => {
    setConvVolts(newVolts);
    const calculatedAmps = newVolts > 0 ? Number((convWatts / newVolts).toFixed(2)) : 0;
    setConvAmps(calculatedAmps);
  };

  // Tab 2: Battery Runtime state
  const [batteryVoltage, setBatteryVoltage] = useState<number>(12);
  const [batteryAh, setBatteryAh] = useState<number>(100);
  const [loadWatts, setLoadWatts] = useState<number>(150);

  // Runtime calculation: (V * Ah * DoD * InverterEff) / LoadWatts
  // LiFePO4: 90% DoD, Inverter 90% eff
  // AGM / Lead-Acid: 50% DoD, Inverter 88% eff
  const lifepo4Hours =
    loadWatts > 0
      ? ((batteryVoltage * batteryAh * 0.9 * 0.9) / loadWatts).toFixed(1)
      : "0";
  const agmHours =
    loadWatts > 0
      ? ((batteryVoltage * batteryAh * 0.5 * 0.88) / loadWatts).toFixed(1)
      : "0";

  // Tab 3: Appliance Surge state
  const [selectedApplianceIndex, setSelectedApplianceIndex] = useState<number>(0);
  const appliance = COMMON_APPLIANCES[selectedApplianceIndex];
  const surgeDelta = appliance.surgeWatts - appliance.runningWatts;
  const recommendedGenWatts = Math.round(appliance.surgeWatts * 1.25);

  const convWattsId = useId();
  const convAmpsId = useId();
  const batteryAhId = useId();
  const loadWattsId = useId();
  const applianceSelectId = useId();

  const focus =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";
  const inputCls = `w-full min-h-10 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono font-semibold text-slate-900 tabular-nums ${focus}`;
  const labelCls = "block text-sm font-semibold text-slate-700 mb-1.5";
  const linkCls = `inline-flex min-h-6 items-center text-sm font-semibold text-slate-900 underline underline-offset-4 hover:text-blue-700 ${focus}`;
  const optionCls = (on: boolean) =>
    `min-h-10 py-2 px-2 rounded-lg text-sm font-semibold border text-center ${focus} ${
      on
        ? "bg-slate-900 border-slate-900 text-white"
        : "bg-white border-slate-300 text-slate-700 hover:border-slate-500"
    }`;
  const tabCls = (on: boolean) =>
    `min-h-11 py-2 px-2 text-sm font-semibold text-center border-b-2 ${focus} focus-visible:ring-inset focus-visible:ring-offset-0 ${
      on
        ? "border-blue-600 text-slate-900"
        : "border-transparent text-slate-600 hover:text-slate-900"
    }`;

  return (
    <div className="bg-white rounded-lg border border-slate-300 overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50 px-4 pt-4 sm:px-5">
        <h2 className="mb-2 text-base font-semibold text-slate-900">
          Quick power checker
        </h2>
        <div role="tablist" aria-label="Quick power checks" className="grid grid-cols-3 gap-1">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "converter"}
            onClick={() => setActiveTab("converter")}
            className={tabCls(activeTab === "converter")}
          >
            Watts to Amps
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "runtime"}
            onClick={() => setActiveTab("runtime")}
            className={tabCls(activeTab === "runtime")}
          >
            Battery Hours
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "surge"}
            onClick={() => setActiveTab("surge")}
            className={tabCls(activeTab === "surge")}
          >
            Motor Surge
          </button>
        </div>
      </div>

      <div role="tabpanel" className="p-4 sm:p-5 space-y-5">
        {activeTab === "converter" && (
          <div className="space-y-4">
            <div>
              <span className={labelCls}>Circuit voltage</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "12V DC", val: 12 },
                  { label: "120V AC", val: 120 },
                  { label: "240V AC", val: 240 },
                ].map((v) => (
                  <button
                    key={v.val}
                    type="button"
                    aria-pressed={convVolts === v.val}
                    onClick={() => handleVoltsChange(v.val)}
                    className={optionCls(convVolts === v.val)}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={convWattsId} className={labelCls}>
                  Power (watts)
                </label>
                <input
                  id={convWattsId}
                  type="number"
                  min="0"
                  step="50"
                  value={convWatts}
                  onChange={(e) => handleWattsChange(Math.max(0, Number(e.target.value)))}
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor={convAmpsId} className={labelCls}>
                  Current (amps)
                </label>
                <input
                  id={convAmpsId}
                  type="number"
                  min="0"
                  step="0.5"
                  value={convAmps}
                  onChange={(e) => handleAmpsChange(Math.max(0, Number(e.target.value)))}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm flex items-center justify-between gap-3">
              <span className="text-slate-700">Continuous load (125%):</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums text-right">
                {convAmps > 0
                  ? `${minBreakerAmps.toFixed(1)}A min${
                      convVolts !== 12 && standardBreakerAmps !== null
                        ? ` / ${standardBreakerAmps}A breaker`
                        : ""
                    }`
                  : "Enter a load"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <Link href="/watts-to-amps-calculator" className={linkCls}>
                Full Watts to Amps calculator
              </Link>
              <Link href="/amps-to-watts-calculator" className={linkCls}>
                Amps to Watts calculator
              </Link>
            </div>
          </div>
        )}

        {activeTab === "runtime" && (
          <div className="space-y-4">
            <div>
              <span className={labelCls}>Bank nominal voltage</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "12V bank", val: 12 },
                  { label: "24V bank", val: 24 },
                  { label: "48V bank", val: 48 },
                ].map((v) => (
                  <button
                    key={v.val}
                    type="button"
                    aria-pressed={batteryVoltage === v.val}
                    onClick={() => setBatteryVoltage(v.val)}
                    className={optionCls(batteryVoltage === v.val)}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={batteryAhId} className={labelCls}>
                  Battery rating (Ah)
                </label>
                <input
                  id={batteryAhId}
                  type="number"
                  min="10"
                  step="10"
                  value={batteryAh}
                  onChange={(e) => setBatteryAh(Math.max(1, Number(e.target.value)))}
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor={loadWattsId} className={labelCls}>
                  Continuous load (watts)
                </label>
                <input
                  id={loadWattsId}
                  type="number"
                  min="10"
                  step="25"
                  value={loadWatts}
                  onChange={(e) => setLoadWatts(Math.max(1, Number(e.target.value)))}
                  className={inputCls}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
                <div className="text-xs font-semibold text-slate-700">
                  LiFePO4 (90% DoD)
                </div>
                <div className="text-xl font-mono font-semibold text-slate-900 mt-1 tabular-nums">
                  ~{lifepo4Hours} hrs
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {(batteryVoltage * batteryAh * 0.9).toFixed(0)} usable Wh
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
                <div className="text-xs font-semibold text-slate-700">
                  AGM / lead-acid (50% DoD)
                </div>
                <div className="text-xl font-mono font-semibold text-slate-900 mt-1 tabular-nums">
                  ~{agmHours} hrs
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  {(batteryVoltage * batteryAh * 0.5).toFixed(0)} usable Wh
                </div>
              </div>
            </div>

            <div>
              <Link href="/ups-battery-backup-calculator" className={linkCls}>
                Full battery and UPS runtime calculator
              </Link>
            </div>
          </div>
        )}

        {activeTab === "surge" && (
          <div className="space-y-4">
            <div>
              <label htmlFor={applianceSelectId} className={labelCls}>
                Motorized appliance
              </label>
              <select
                id={applianceSelectId}
                value={selectedApplianceIndex}
                onChange={(e) => setSelectedApplianceIndex(Number(e.target.value))}
                className={`${inputCls} font-sans font-medium`}
              >
                {COMMON_APPLIANCES.map((item, idx) => (
                  <option key={item.name} value={idx}>
                    {item.name} ({item.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-xs font-semibold text-slate-700">Running demand</div>
                <div className="text-lg font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {appliance.runningWatts.toLocaleString()} W
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-xs font-semibold text-slate-700">Peak starting surge</div>
                <div className="text-lg font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">
                  {appliance.surgeWatts.toLocaleString()} W
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-700">
              <span className="font-semibold text-slate-900">Surge delta (+{surgeDelta}W): </span>
              <span>{appliance.notes}</span>
            </p>

            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm flex items-center justify-between gap-3">
              <span className="text-slate-700">Recommended generator size:</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums text-right">
                {recommendedGenWatts.toLocaleString()} W (125% margin)
              </span>
            </div>

            <div>
              <Link href="/generator-size-calculator" className={linkCls}>
                Add to the generator load inventory
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
