"use client";

import React, { useMemo, useState } from "react";
import {
  DEFAULT_APPLIANCES,
  GENERATOR_PRESETS,
  SelectedAppliance,
  calculateGeneratorSize,
  getEssentialOutagePreset,
} from "@/lib/calculators/generator-size";

export function EmbedGeneratorSizeCalculator() {
  const [appliances, setAppliances] = useState<SelectedAppliance[]>(() =>
    getEssentialOutagePreset()
  );
  const [activePresetId, setActivePresetId] = useState<string>("essential_outage");
  const [addId, setAddId] = useState<string>(DEFAULT_APPLIANCES[0]?.id ?? "");

  const result = useMemo(
    () => calculateGeneratorSize({ appliances, powerFactor: 1.0 }),
    [appliances]
  );

  const handleApplyPreset = (presetId: string) => {
    const preset = GENERATOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(presetId);
    const items: SelectedAppliance[] = [];
    for (const entry of preset.items) {
      const def = DEFAULT_APPLIANCES.find((a) => a.id === entry.id);
      if (def) {
        items.push({
          id: def.id,
          name: def.name,
          category: def.category,
          quantity: entry.quantity,
          runningWatts: def.defaultRunningWatts,
          startingWatts: def.defaultStartingWatts,
        });
      }
    }
    setAppliances(items);
  };

  const handleAddAppliance = () => {
    const def = DEFAULT_APPLIANCES.find((a) => a.id === addId);
    if (!def) return;
    setActivePresetId("");
    setAppliances((prev) => {
      const existing = prev.find((i) => i.id === def.id);
      if (existing) {
        return prev.map((i) =>
          i.id === def.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: def.id,
          name: def.name,
          category: def.category,
          quantity: 1,
          runningWatts: def.defaultRunningWatts,
          startingWatts: def.defaultStartingWatts,
        },
      ];
    });
  };

  const handleQty = (id: string, delta: number) => {
    setActivePresetId("");
    setAppliances((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 p-4 sm:p-5">
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <h1 className="text-lg font-bold text-slate-900">
            Generator Size Calculator
          </h1>
          <button
            type="button"
            onClick={() => handleApplyPreset("essential_outage")}
            className="min-h-[28px] px-2.5 py-1 text-xs font-semibold text-blue-700 hover:text-blue-900 border border-slate-200 rounded-lg bg-slate-50"
          >
            Reset
          </button>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2">
          {GENERATOR_PRESETS.slice(0, 4).map((p) => {
            const active = activePresetId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleApplyPreset(p.id)}
                className={`min-h-[32px] px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                  active
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        {/* Result Summary */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-slate-600">
                Recommended Generator Capacity (with 25% headroom)
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono">
                {Math.round(result.planningCapacityWatts).toLocaleString("en-US")} W
              </p>
            </div>
            <p className="text-sm font-semibold text-blue-700 font-mono">
              {result.planningKw.toFixed(2)} kW
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 text-xs">
            <div>
              <span className="text-slate-600 block">Continuous Running</span>
              <span className="font-mono font-bold text-slate-900 text-sm">
                {result.totalRunningWatts.toLocaleString("en-US")} W
              </span>
            </div>
            <div>
              <span className="text-slate-600 block">Peak Starting Demand</span>
              <span className="font-mono font-bold text-slate-900 text-sm">
                {result.peakStartingDemand.toLocaleString("en-US")} W
              </span>
            </div>
          </div>
        </div>

        {/* Add Appliance */}
        <div className="flex flex-col sm:flex-row gap-2">
          <select
            aria-label="Select appliance to add"
            value={addId}
            onChange={(e) => setAddId(e.target.value)}
            className="flex-1 min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
          >
            {DEFAULT_APPLIANCES.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.defaultRunningWatts}W run / {a.defaultStartingWatts}W start)
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAddAppliance}
            className="min-h-[38px] px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition shrink-0"
          >
            Add Load
          </button>
        </div>

        {/* Active Loads */}
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
          {appliances.length === 0 ? (
            <p className="p-3 text-xs text-slate-600 text-center">
              No loads selected. Choose a preset or add an appliance above.
            </p>
          ) : (
            appliances.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 px-3 py-2 text-xs sm:text-sm"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-600 font-mono">
                    {item.runningWatts}W run / {item.startingWatts}W start
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleQty(item.id, -1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-mono font-semibold text-slate-900">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQty(item.id, 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Attribution Link */}
        <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <a
            href="https://calcmypower.com/generator-size-calculator"
            target="_blank"
            rel="noopener"
            className="font-semibold text-blue-700 hover:underline"
          >
            Generator size calculator by CalcMyPower
          </a>
        </div>
      </div>
    </div>
  );
}
