"use client";

import React, { useState, useMemo, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Zap,
  RotateCcw,
  Plus,
  Trash2,
  Search,
  AlertTriangle,
  ShieldAlert,
  Info,
  CheckCircle2,
  ArrowRight,
  Flame,
  ShoppingBag,
  ExternalLink,
  Copy,
  Check,
  ClipboardList,
} from "lucide-react";
import { CalculatorShell } from "./CalculatorShell";
import { FormulaSection } from "./FormulaSection";
import { WorkedExampleSection } from "./WorkedExampleSection";
import { AssumptionsSection } from "./AssumptionsSection";
import { DisclaimerSection } from "./DisclaimerSection";
import { FaqSection } from "./FaqSection";
import { RelatedCalculators } from "./RelatedCalculators";
import { ResultHardwareMatchBar } from "@/components/monetization/ResultHardwareMatchBar";
import {
  calculateGeneratorSize,
  getEssentialOutagePreset,
  getGeneratorScenario,
  formatGeneratorSummaryForClipboard,
  DEFAULT_APPLIANCES,
  GENERATOR_PRESETS,
  GENERATOR_SIZE_FAQS,
  APPLIANCE_CATEGORIES,
  SelectedAppliance,
  ApplianceCategory,
} from "@/lib/calculators/generator-size";

const ScenarioUrlSync: React.FC<{
  onScenarioLoad: (appliances: SelectedAppliance[], presetId: string) => void;
}> = ({ onScenarioLoad }) => {
  const searchParams = useSearchParams();
  const scenarioParam = searchParams.get("scenario");

  useEffect(() => {
    if (scenarioParam) {
      const scenario = getGeneratorScenario(scenarioParam);
      if (scenario) {
        onScenarioLoad(scenario.appliances, scenario.id);
      }
    }
  }, [scenarioParam, onScenarioLoad]);

  return null;
};

export const GeneratorSizeCalculator: React.FC = () => {
  // State: selected appliances initialized deterministically with the "Essential Outage" preset for SSR
  const [selectedAppliances, setSelectedAppliances] = useState<SelectedAppliance[]>(
    () => getEssentialOutagePreset()
  );

  // State: Active preset tracker for UX feedback
  const [activePresetId, setActivePresetId] = useState<string | null>(
    "essential_outage"
  );

  const handleScenarioLoad = useCallback(
    (appliances: SelectedAppliance[], presetId: string) => {
      setSelectedAppliances(appliances);
      setActivePresetId(presetId);
    },
    []
  );

  // State: Copy summary feedback
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  // State: Search and category filters for available appliances library
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ApplianceCategory | "all">("all");

  // State: Custom appliance form
  const [customName, setCustomName] = useState("");
  const [customRunning, setCustomRunning] = useState<string>("");
  const [customStarting, setCustomStarting] = useState<string>("");
  const [customNoSurge, setCustomNoSurge] = useState(false);
  const [customError, setCustomError] = useState<string | null>(null);

  // Power factor selection (default 0.80 illustrative assumption)
  const [powerFactor, setPowerFactor] = useState<number>(0.8);

  // Filtered available appliances
  const filteredAvailableAppliances = useMemo(() => {
    return DEFAULT_APPLIANCES.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.notes?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Main Calculation Execution
  const calculation = useMemo(() => {
    return calculateGeneratorSize({
      appliances: selectedAppliances,
      powerFactor,
    });
  }, [selectedAppliances, powerFactor]);

  // Preset Handlers
  const handleApplyPreset = (presetId: string) => {
    setActivePresetId(presetId);
    const preset = GENERATOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;

    const newSelected: SelectedAppliance[] = [];
    for (const item of preset.items) {
      const def = DEFAULT_APPLIANCES.find((d) => d.id === item.id);
      if (def) {
        newSelected.push({
          id: `${def.id}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          name: def.name,
          category: def.category,
          quantity: item.quantity,
          runningWatts: def.defaultRunningWatts,
          startingWatts: def.defaultStartingWatts,
          isCustom: false,
        });
      }
    }

    setSelectedAppliances(newSelected);
  };

  const handleClearAll = () => {
    setSelectedAppliances([]);
    setActivePresetId(null);
  };

  const handleResetDefaults = () => {
    setSelectedAppliances(getEssentialOutagePreset());
    setActivePresetId("essential_outage");
    setSearchQuery("");
    setSelectedCategory("all");
    setCustomName("");
    setCustomRunning("");
    setCustomStarting("");
    setCustomNoSurge(false);
    setCustomError(null);
  };

  // Copy Summary Handler for Contractor / Electrician
  const handleCopySummary = useCallback(async () => {
    const summaryText = formatGeneratorSummaryForClipboard(
      calculation,
      selectedAppliances
    );
    let success = false;

    if (typeof window !== "undefined") {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(summaryText);
          success = true;
        } catch {
          // Fall back to execCommand
        }
      }

      if (!success) {
        try {
          const textArea = document.createElement("textarea");
          textArea.value = summaryText;
          textArea.style.position = "fixed";
          textArea.style.left = "-999999px";
          textArea.style.top = "-999999px";
          textArea.setAttribute("aria-hidden", "true");
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          success = document.execCommand("copy");
          document.body.removeChild(textArea);
        } catch {
          success = false;
        }
      }
    }

    if (success) {
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2500);
    } else {
      setCopyState("error");
      setTimeout(() => setCopyState("idle"), 3000);
    }
  }, [calculation, selectedAppliances]);

  // Appliance List Item Handlers
  const handleAddFromLibrary = (defId: string) => {
    const def = DEFAULT_APPLIANCES.find((d) => d.id === defId);
    if (!def) return;

    setActivePresetId(null); // Customized
    // Check if item already exists in selected list, increment qty
    const existingIndex = selectedAppliances.findIndex(
      (item) => !item.isCustom && item.name === def.name
    );

    if (existingIndex >= 0) {
      const updated = [...selectedAppliances];
      updated[existingIndex].quantity += 1;
      setSelectedAppliances(updated);
    } else {
      setSelectedAppliances([
        ...selectedAppliances,
        {
          id: `${def.id}_${Date.now()}`,
          name: def.name,
          category: def.category,
          quantity: 1,
          runningWatts: def.defaultRunningWatts,
          startingWatts: def.defaultStartingWatts,
          isCustom: false,
        },
      ]);
    }
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setActivePresetId(null);
    setSelectedAppliances((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = Math.max(0, item.quantity + delta);
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleUpdateRunningWatts = (id: string, val: string) => {
    setActivePresetId(null);
    const num = Math.max(0, Number(val) || 0);
    setSelectedAppliances((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newStart = Math.max(item.startingWatts, num);
          return { ...item, runningWatts: num, startingWatts: newStart };
        }
        return item;
      })
    );
  };

  const handleUpdateStartingWatts = (id: string, val: string) => {
    setActivePresetId(null);
    const num = Math.max(0, Number(val) || 0);
    setSelectedAppliances((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return { ...item, startingWatts: num };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (id: string) => {
    setActivePresetId(null);
    setSelectedAppliances((prev) => prev.filter((item) => item.id !== id));
  };

  // Custom Appliance Handler
  const handleAddCustomAppliance = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomError(null);

    if (!customName.trim()) {
      setCustomError("Please enter an appliance name.");
      return;
    }

    const runNum = Number(customRunning);
    if (isNaN(runNum) || runNum <= 0) {
      setCustomError("Running watts must be greater than 0.");
      return;
    }

    let startNum = runNum;
    if (!customNoSurge) {
      startNum = Number(customStarting);
      if (isNaN(startNum) || startNum < runNum) {
        setCustomError(
          "Starting watts must be greater than or equal to running watts (or check 'No Motor Surge / Unknown')."
        );
        return;
      }
    }

    const newItem: SelectedAppliance = {
      id: `custom_${Date.now()}`,
      name: customName.trim(),
      category: "other",
      quantity: 1,
      runningWatts: runNum,
      startingWatts: startNum,
      isCustom: true,
    };

    setSelectedAppliances((prev) => [...prev, newItem]);
    setActivePresetId(null);
    setCustomName("");
    setCustomRunning("");
    setCustomStarting("");
    setCustomNoSurge(false);
  };

  // Input Controls Node
  const inputSectionContent = (
    <div className="space-y-8">
      {/* Model Limitation Notice */}
      <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-900 flex items-start gap-3 shadow-xs">
        <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-amber-950">Model limit</p>
          <p className="leading-relaxed">
            This model assumes only one large motor starts at a time. If several can start together, get a manufacturer or engineering analysis.
          </p>
        </div>
      </div>

      {/* Quick Presets & Clear All Controls */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Quick Scenario Presets
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Start from an example outage or build your own list.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {GENERATOR_PRESETS.map((p) => {
            const isActive = activePresetId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleApplyPreset(p.id)}
                className={`text-left p-3 rounded-xl border transition flex flex-col justify-between ${
                  isActive
                    ? "border-blue-600 bg-blue-50/90 text-blue-950 ring-2 ring-blue-600/25 shadow-sm scale-[1.01]"
                    : "border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-white text-slate-800 hover:shadow-xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs">{p.name}</span>
                    {isActive && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 bg-blue-600 text-white rounded-full">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    {p.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {activePresetId === "essential_outage" && (
          <div className="text-[11px] text-blue-800 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span>
              <strong>Example scenario:</strong> common essential circuits. Edit quantities or add loads below.
            </span>
          </div>
        )}

        {activePresetId === "winter-essentials" && (
          <div className="text-[11px] text-blue-950 bg-blue-50/90 border border-blue-200 rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span>
                <strong>Loaded:</strong> Winter Storm Essentials (5.1 kW). Edit the values below to match your home.
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold underline shrink-0 text-left sm:text-right"
            >
              Reset to Defaults
            </button>
          </div>
        )}

        {activePresetId === "refrigerator-outage" && (
          <div className="text-[11px] text-blue-950 bg-blue-50/90 border border-blue-200 rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span>
                <strong>Loaded:</strong> Kitchen Refrigerator Outage Plan. Edit the values below to match your home.
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold underline shrink-0 text-left sm:text-right"
            >
              Reset to Defaults
            </button>
          </div>
        )}
      </div>

      {/* Selected Loads Section */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Selected Appliances &amp; Equipment ({selectedAppliances.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Default wattages are typical estimates. Check nameplates and edit as needed.
          </p>
        </div>

        {selectedAppliances.length === 0 ? (
          <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-xl space-y-2">
            <Zap className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">No appliances selected</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Add appliances from the library below or choose a preset.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile (<640px) Card/Row Layout: No Horizontal Scrolling Required */}
            <div className="sm:hidden space-y-2.5">
              {selectedAppliances.map((item) => {
                const isDriver = calculation.surgeDriverName === item.name;
                const subtotalRun = item.quantity * item.runningWatts;
                const surgeDelta = Math.max(0, item.startingWatts - item.runningWatts);

                return (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-xl border space-y-3 ${
                      isDriver
                        ? "border-amber-300 bg-amber-50/40"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="font-semibold text-xs text-slate-900 flex items-center gap-1.5 flex-wrap">
                          <span>{item.name}</span>
                          {item.isCustom && (
                            <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">
                              Custom
                            </span>
                          )}
                          {isDriver && (
                            <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full font-bold inline-flex items-center gap-0.5">
                              <Flame className="w-2.5 h-2.5 text-amber-600" />
                              Surge Driver
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="capitalize">{item.category.replace("_", " ")}</span>
                          <span>•</span>
                          <span>
                            {surgeDelta > 0
                              ? `+${surgeDelta.toLocaleString()}W startup surge`
                              : "No startup surge"}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg border border-slate-200 bg-slate-50 transition shrink-0"
                        title={`Remove ${item.name}`}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-100">
                      {/* Quantity */}
                      <div>
                        <span className="block text-[10px] font-semibold text-slate-500 uppercase mb-1">
                          Qty
                        </span>
                        <div className="flex items-center justify-between border border-slate-300 rounded-lg px-1.5 py-1 bg-white">
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item.id, -1)}
                            className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-sm"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            -
                          </button>
                          <span className="font-bold text-xs text-slate-800">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item.id, 1)}
                            className="w-7 h-7 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center text-sm"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Running Watts */}
                      <div>
                        <label
                          htmlFor={`mobile-running-watts-${item.id}`}
                          className="block text-[10px] font-semibold text-slate-500 uppercase mb-1"
                        >
                          Running (W)
                        </label>
                        <input
                          type="number"
                          min="0"
                          id={`mobile-running-watts-${item.id}`}
                          name={`mobile-running-watts-${item.id}`}
                          aria-label={`Running watts for ${item.name}`}
                          value={item.runningWatts}
                          onChange={(e) =>
                            handleUpdateRunningWatts(item.id, e.target.value)
                          }
                          className="w-full text-right font-medium text-xs px-2 py-1.5 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>

                      {/* Starting Watts */}
                      <div>
                        <label
                          htmlFor={`mobile-starting-watts-${item.id}`}
                          className="block text-[10px] font-semibold text-slate-500 uppercase mb-1"
                        >
                          Starting (W)
                        </label>
                        <input
                          type="number"
                          min={item.runningWatts}
                          id={`mobile-starting-watts-${item.id}`}
                          name={`mobile-starting-watts-${item.id}`}
                          aria-label={`Starting watts for ${item.name}`}
                          value={item.startingWatts}
                          onChange={(e) =>
                            handleUpdateStartingWatts(item.id, e.target.value)
                          }
                          className="w-full text-right font-medium text-xs px-2 py-1.5 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-slate-100">
                      <span>Running Subtotal ({item.quantity}×):</span>
                      <span className="font-bold text-slate-900">
                        {subtotalRun.toLocaleString()} W
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tablet & Desktop (>=640px) Table Layout */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 font-semibold text-[11px] uppercase tracking-wider">
                    <th className="py-2.5 px-2">Appliance</th>
                    <th className="py-2.5 px-2 text-center w-20">Qty</th>
                    <th className="py-2.5 px-2 text-right w-24">Running (W)</th>
                    <th className="py-2.5 px-2 text-right w-24">Starting (W)</th>
                    <th className="py-2.5 px-2 text-right w-24">Subtotal</th>
                    <th className="py-2.5 px-1 text-center w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedAppliances.map((item) => {
                    const isDriver = calculation.surgeDriverName === item.name;
                    const subtotalRun = item.quantity * item.runningWatts;

                    return (
                      <tr
                        key={item.id}
                        className={`hover:bg-slate-50/70 transition ${
                          isDriver ? "bg-amber-50/50" : ""
                        }`}
                      >
                        <td className="py-2.5 px-2">
                          <div className="font-semibold text-slate-900 flex items-center gap-1.5 flex-wrap">
                            <span>{item.name}</span>
                            {item.isCustom && (
                              <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">
                                Custom
                              </span>
                            )}
                            {isDriver && (
                              <span
                                className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full font-bold inline-flex items-center gap-0.5"
                                title="Largest additional startup surge driver"
                              >
                                <Flame className="w-2.5 h-2.5 text-amber-600" />
                                Surge Driver
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-500 capitalize">
                            {item.category.replace("_", " ")}
                          </span>
                        </td>

                        {/* Quantity Stepper */}
                        <td className="py-2.5 px-2">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.id, -1)}
                              className="w-7 h-7 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition text-sm"
                              title={`Decrease quantity of ${item.name}`}
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              -
                            </button>
                            <span className="w-5 text-center font-bold text-slate-800">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.id, 1)}
                              className="w-7 h-7 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center transition text-sm"
                              title={`Increase quantity of ${item.name}`}
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              +
                            </button>
                          </div>
                        </td>

                        {/* Editable Running Watts */}
                        <td className="py-2.5 px-2 text-right">
                          <input
                            type="number"
                            min="0"
                            id={`running-watts-${item.id}`}
                            name={`running-watts-${item.id}`}
                            aria-label={`Running watts for ${item.name}`}
                            value={item.runningWatts}
                            onChange={(e) =>
                              handleUpdateRunningWatts(item.id, e.target.value)
                            }
                            className="w-20 text-right font-medium text-xs px-1.5 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                            title="Edit running wattage estimate"
                          />
                        </td>

                        {/* Editable Starting Watts */}
                        <td className="py-2.5 px-2 text-right">
                          <input
                            type="number"
                            min={item.runningWatts}
                            id={`starting-watts-${item.id}`}
                            name={`starting-watts-${item.id}`}
                            aria-label={`Starting watts for ${item.name}`}
                            value={item.startingWatts}
                            onChange={(e) =>
                              handleUpdateStartingWatts(item.id, e.target.value)
                            }
                            className="w-20 text-right font-medium text-xs px-1.5 py-1 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
                            title="Edit starting wattage estimate"
                          />
                        </td>

                        {/* Subtotal Running */}
                        <td className="py-2.5 px-2 text-right font-bold text-slate-900">
                          {subtotalRun.toLocaleString()} W
                        </td>

                        {/* Remove Action */}
                        <td className="py-2.5 px-1 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-slate-400 hover:text-rose-600 p-1 rounded-md transition"
                            title={`Remove ${item.name}`}
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Appliance Library Picker & Search */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Add Appliances from Library
            </h2>
            <p className="text-xs text-slate-500">
              Click any appliance to add it to your calculation table.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-60">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              id="library-search"
              name="librarySearch"
              aria-label="Search appliance library"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fridge, pump, saw..."
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition ${
              selectedCategory === "all"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
          >
            All
          </button>
          {APPLIANCE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition ${
                selectedCategory === cat.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-700"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid of Available Appliances */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
          {filteredAvailableAppliances.map((def) => {
            const delta = Math.max(0, def.defaultStartingWatts - def.defaultRunningWatts);

            return (
              <div
                key={def.id}
                className="p-2.5 border border-slate-200 rounded-xl hover:border-blue-400 bg-slate-50/50 hover:bg-white transition flex flex-col justify-between"
              >
                <div className="mb-1.5">
                  <p className="font-bold text-xs text-slate-900 leading-snug">
                    {def.name}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-600">
                    <span>{def.defaultRunningWatts}W run</span>
                    {delta > 0 ? (
                      <span className="text-amber-700 font-semibold">
                        +{delta}W surge
                      </span>
                    ) : (
                      <span className="text-slate-400">no surge</span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddFromLibrary(def.id)}
                  className="w-full mt-1 inline-flex items-center justify-center gap-1 px-2 py-1 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-lg transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to List</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Appliance Entry */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Add Custom Equipment / Unlisted Appliance
          </h2>
          <p className="text-xs text-slate-500">
            Enter nameplate wattages for anything not in the library.
          </p>
        </div>

        <form onSubmit={handleAddCustomAppliance} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label htmlFor="custom-appliance-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Appliance Name
              </label>
              <input
                type="text"
                id="custom-appliance-name"
                name="customName"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Dehumidifier, Welder"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label htmlFor="custom-running-watts" className="block text-xs font-semibold text-slate-700 mb-1">
                Running Watts (W)
              </label>
              <input
                type="number"
                min="0"
                id="custom-running-watts"
                name="customRunning"
                value={customRunning}
                onChange={(e) => setCustomRunning(e.target.value)}
                placeholder="e.g. 700"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label htmlFor="custom-starting-watts" className="block text-xs font-semibold text-slate-700 mb-1">
                Starting / Surge Watts (W)
              </label>
              <input
                type="number"
                min={customRunning || "0"}
                id="custom-starting-watts"
                name="customStarting"
                disabled={customNoSurge}
                value={customNoSurge ? customRunning : customStarting}
                onChange={(e) => setCustomStarting(e.target.value)}
                placeholder="e.g. 1500"
                className="w-full text-xs px-2.5 py-1.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-hidden disabled:bg-slate-100 disabled:text-slate-400"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label htmlFor="custom-no-surge" className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                id="custom-no-surge"
                name="customNoSurge"
                checked={customNoSurge}
                onChange={(e) => setCustomNoSurge(e.target.checked)}
                className="rounded-sm border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>No motor surge / unknown (sets starting = running watts)</span>
            </label>

            <button
              type="submit"
              className="px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition inline-flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Custom Load</span>
            </button>
          </div>

          {customError && (
            <p className="text-xs text-rose-600 font-semibold bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg">
              {customError}
            </p>
          )}
        </form>
      </div>

      {/* Informational Methodology Breakdown Card */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-blue-400" />
          <h2 className="text-sm md:text-base font-bold">
            How the Result Is Built
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-0.5">
            <span className="text-slate-400 text-[10px] block">Step 1: Running Load</span>
            <p className="text-base font-black text-white">
              {calculation.totalRunningWatts.toLocaleString()} W
            </p>
            <p className="text-[10px] text-slate-400">
              Sum of running watts.
            </p>
          </div>

          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-0.5">
            <span className="text-slate-400 text-[10px] block">Step 2: Largest Surge</span>
            <p className="text-base font-black text-amber-400">
              +{calculation.largestAdditionalStartingWatts.toLocaleString()} W
            </p>
            <p className="text-[10px] text-slate-400 leading-snug">
              {calculation.surgeDriverName
                ? `Driver: ${calculation.surgeDriverName}`
                : "No motor surge"}
            </p>
          </div>

          <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 space-y-0.5">
            <span className="text-slate-400 text-[10px] block">Step 3: Peak Demand</span>
            <p className="text-base font-black text-white">
              {calculation.peakStartingDemand.toLocaleString()} W
            </p>
            <p className="text-[10px] text-slate-400">
              Running + single largest surge.
            </p>
          </div>

          <div className="bg-slate-800/80 p-3 rounded-xl border border-blue-500/50 bg-blue-950/20 space-y-0.5">
            <span className="text-blue-300 text-[10px] block">
              Step 4: Planning (+25%)
            </span>
            <p className="text-base font-black text-blue-400">
              {calculation.planningCapacityWatts.toLocaleString(undefined, {
                maximumFractionDigits: 1,
              })}{" "}
              W
            </p>
            <p className="text-[10px] text-blue-200">
              Peak demand × 1.25.
            </p>
          </div>
        </div>

      </div>
    </div>
  );

  // Result Section Node
  const resultSectionContent = (
    <div className="space-y-6">
      {/* Primary Capacity Card */}
      <div className="bg-gradient-to-br from-blue-600 to-sky-700 text-white rounded-2xl p-6 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-blue-500/40 text-blue-100 border border-blue-400/40">
            <Zap className="w-3.5 h-3.5 text-blue-200" />
            <span>Recommended Capacity</span>
          </span>
          <span className="text-xs text-blue-200">1.25× Planning Margin</span>
        </div>

        <div>
          <p className="text-3xl sm:text-4xl font-black tracking-tight">
            {Math.round(calculation.planningCapacityWatts).toLocaleString()} Watts
          </p>
          <p className="text-sm font-medium text-blue-100 mt-1">
            ({calculation.planningKw.toFixed(2)} kW Planning Capacity)
          </p>
        </div>

        <div className="text-xs text-blue-100/90 leading-relaxed pt-2 border-t border-blue-500/40">
          Covers a <strong>{calculation.totalRunningWatts.toLocaleString()}W</strong> running load plus a{" "}
          <strong>{calculation.largestAdditionalStartingWatts.toLocaleString()}W</strong> motor surge, with 25% headroom.
        </div>

        {/* Dynamic Matched Hardware Bar */}
        <ResultHardwareMatchBar
          calculatorSlug="generator-size-calculator"
          calculatedValue={calculation.planningCapacityWatts}
        />
      </div>

      {/* Secondary Electrical Metrics Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Electrical Sizing Metrics
        </h3>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Total Running Load</span>
            <p className="text-base font-bold text-slate-900 mt-0.5">
              {calculation.totalRunningWatts.toLocaleString()} W
            </p>
            <span className="text-[10px] text-slate-500 block">
              {(calculation.totalRunningWatts / 1000).toFixed(2)} kW continuous
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-500 block text-[11px]">Peak Starting Demand</span>
            <p className="text-base font-bold text-slate-900 mt-0.5">
              {calculation.peakStartingDemand.toLocaleString()} W
            </p>
            <span className="text-[10px] text-slate-500 block">
              {(calculation.peakStartingDemand / 1000).toFixed(2)} kW momentary
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 col-span-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-slate-500 text-[11px]">Apparent Power (kVA)</span>
              <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded font-semibold">
                PF = {calculation.powerFactorUsed.toFixed(2)} (Assumption)
              </span>
            </div>
            <p className="text-base font-bold text-slate-900">
              {calculation.planningKva.toFixed(2)} kVA
            </p>
            <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1 pt-1 border-t border-slate-200">
              <span>Running: {calculation.runningKva.toFixed(2)} kVA</span>
              <span>Peak: {calculation.peakKva.toFixed(2)} kVA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contractor & Electrician Clipboard Export Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-blue-600 shrink-0" />
            <h3 className="font-bold text-slate-900 text-sm">
              Contractor &amp; Electrician Summary
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-medium">1-Click Export</span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          Copy your load summary to share with an electrician or contractor.
        </p>

        <button
          type="button"
          onClick={handleCopySummary}
          className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition duration-150 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            copyState === "copied"
              ? "bg-emerald-600 text-white"
              : copyState === "error"
              ? "bg-rose-600 text-white"
              : "bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
          }`}
          aria-label="Copy load calculation summary to clipboard"
        >
          {copyState === "copied" ? (
            <>
              <Check className="w-4 h-4 text-white" />
              <span>Copied to Clipboard!</span>
            </>
          ) : copyState === "error" ? (
            <>
              <AlertTriangle className="w-4 h-4 text-white" />
              <span>Could Not Copy Automatically</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-slate-300" />
              <span>Copy for Electrician / Contractor</span>
            </>
          )}
        </button>

        <p className="text-[11px] text-slate-400 leading-normal text-center">
          Includes running load, surge driver, and safety notes.
        </p>
      </div>

      {/* Generator Specification Matching Guide */}
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 text-xs text-emerald-950 space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <h4 className="font-bold text-emerald-900 text-sm">
            How to Match Generator Spec Sheets
          </h4>
        </div>

        <div className="space-y-2 leading-relaxed">
          <p>Compare these figures with the generator nameplate:</p>
          <ul className="space-y-1.5 list-disc list-inside text-emerald-900 font-medium">
            <li>
              <strong>Rated (running) watts:</strong> at least{" "}
              <strong>{Math.round(calculation.planningCapacityWatts).toLocaleString()} W</strong>.
            </li>
            <li>
              <strong>Surge (starting) watts:</strong> at least{" "}
              <strong>{calculation.peakStartingDemand.toLocaleString()} W</strong>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <CalculatorShell
      title="Generator Size Calculator"
      description="Add your appliances to find the generator size you need for home backup, RV, or jobsite use. Covers running load, motor startup surge, and headroom."
      badge="Electrical Sizing Tool"
      category="Generator Sizing"
      calculatorSlug="generator-size-calculator"
      onReset={handleResetDefaults}
      inputSection={inputSectionContent}
      resultSection={resultSectionContent}
    >
      <div className="space-y-10">
        <Suspense fallback={null}>
          <ScenarioUrlSync onScenarioLoad={handleScenarioLoad} />
        </Suspense>
        {/* Contextual Guide Link / Banner */}
        <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 border border-blue-200/80 text-xs sm:text-sm text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Info className="w-4 h-4 text-blue-600 shrink-0" />
            <p>
              Deciding between portable and standby? Read the{" "}
              <Link
                href="/what-size-generator-do-i-need-for-my-house"
                className="font-bold text-blue-700 hover:text-blue-900 underline"
              >
                whole-house generator guide
              </Link>
              {" "}or the{" "}
              <Link
                href="/what-size-generator-to-run-a-refrigerator"
                className="font-bold text-blue-700 hover:text-blue-900 underline"
              >
                refrigerator sizing guide
              </Link>
              .
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/what-size-generator-to-run-a-refrigerator"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
            >
              <span>Fridge Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Formula Section */}
        <FormulaSection
          title="Generator Sizing Formula"
          formulaDisplay="W_planning = (W_running + ΔW_max) × 1.25"
          description="Add all running watts, add the single largest motor surge, then multiply by 1.25."
          variables={[
            {
              symbol: "W_running",
              name: "Total Running Watts",
              unit: "Watts (W)",
              description:
                "Sum of running watts for all loads (quantity × running watts).",
            },
            {
              symbol: "ΔW_max",
              name: "Largest Additional Starting Watts",
              unit: "Watts (W)",
              description:
                "Largest single surge: max(starting watts minus running watts).",
            },
            {
              symbol: "W_peak",
              name: "Peak Starting Demand",
              unit: "Watts (W)",
              description:
                "Demand at the moment the largest motor starts: W_running + ΔW_max.",
            },
            {
              symbol: "1.25",
              name: "Planning Headroom",
              unit: "Multiplier",
              description:
                "Keeps the generator near 80% of its rating, which manufacturers recommend for engine life, altitude loss, and voltage stability. This is an equipment guideline, not an NEC rule.",
            },
          ]}
        />

        {/* Worked Example */}
        <WorkedExampleSection
          title="Worked Example: Winter Storm Outage"
          scenario="Loads: refrigerator (180W running, 1,200W starting), 1/2 HP furnace blower (800W, 2,300W), 1/3 HP sump pump (800W, 1,800W), Wi-Fi router (25W), and LED lighting (160W)."
          steps={[
            {
              stepNumber: 1,
              title: "Add the running watts",
              calculation: "W_running = 180 + 800 + 800 + 25 + 160 = 1,965 Watts",
              explanation: "Everything runs at once, so all running watts count.",
            },
            {
              stepNumber: 2,
              title: "Find the largest single surge",
              calculation:
                "Fridge: 1,020W. Sump pump: 1,000W. Furnace blower: 1,500W. Largest = 1,500 W (furnace blower).",
              explanation:
                "Motors rarely start at the same instant, so only the largest surge is added.",
            },
            {
              stepNumber: 3,
              title: "Peak starting demand",
              calculation: "W_peak = 1,965 W + 1,500 W = 3,465 Watts",
              explanation: "This is what the generator must supply when the furnace blower starts.",
            },
            {
              stepNumber: 4,
              title: "Apply 1.25 headroom",
              calculation: "W_planning = 3,465 W × 1.25 = 4,331 Watts",
              explanation: "This is the running-watt rating to shop for.",
            },
          ]}
          conclusion="A generator with at least 4,331 running watts and a surge rating above 3,465 watts covers this load. A 4,500W to 5,000W unit is a common fit."
        />

        {/* Safety Section */}
        <section className="bg-rose-50/70 border border-rose-200 rounded-2xl p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-100 text-rose-700 rounded-lg">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-rose-950">
              Generator Safety Basics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm text-rose-900">
            <div className="bg-white/80 p-5 rounded-xl border border-rose-200/80 space-y-2">
              <h3 className="font-bold text-rose-950 text-base flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Carbon monoxide (CDC and CPSC)
              </h3>
              <p className="leading-relaxed">
                Run a generator outdoors only, at least 20 feet from windows, doors, and vents, with the exhaust pointed away. Never run one in a garage, basement, or shed, even with the doors open. Keep battery-powered CO alarms inside.
              </p>
            </div>

            <div className="bg-white/80 p-5 rounded-xl border border-rose-200/80 space-y-2">
              <h3 className="font-bold text-rose-950 text-base flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Backfeeding and transfer equipment
              </h3>
              <p className="leading-relaxed">
                Never plug a generator into a wall outlet or dryer receptacle. It energizes utility lines and endangers lineworkers. Connect to house wiring only through a transfer switch or interlock installed by a licensed electrician (NEC Article 702).
              </p>
            </div>
          </div>
        </section>

        {/* Assumptions Section */}
        <AssumptionsSection
          title="Assumptions"
          impactHeader="Effect on Generator Sizing"
          description="Defaults used in this calculator:"
          assumptions={[
            {
              parameter: "Motor start sequencing",
              defaultVal: "Single largest surge",
              realisticRange: "1 to 2 motors at once",
              impact:
                "Simultaneous large motor starts need a bigger generator.",
            },
            {
              parameter: "Planning headroom",
              defaultVal: "25% (1.25×)",
              realisticRange: "10% to 30%",
              impact:
                "A lower factor saves cost but leaves less reserve at altitude or in heat.",
            },
            {
              parameter: "Power factor (kVA estimate)",
              defaultVal: "0.80",
              realisticRange: "0.80 to 1.0",
              impact:
                "Only changes the kVA figure, not the watt result.",
            },
            {
              parameter: "Appliance wattage",
              defaultVal: "Typical estimates",
              realisticRange: "Varies by model",
              impact:
                "Edit values to match nameplates for a closer result.",
            },
          ]}
        />

        {/* Disclaimer Section */}
        <DisclaimerSection
          title="Disclaimer"
          points={[
            "Results are planning estimates for consumer guidance, not engineering analysis. Motor inrush, altitude derating, and local code all affect real sizing.",
            "Have a licensed electrician or engineer confirm any physical installation, and follow the National Electrical Code (NEC) and local building codes.",
          ]}
        />

        {/* FAQ Section */}
        <FaqSection faqs={GENERATOR_SIZE_FAQS} />

        {/* Related Calculators */}
        <RelatedCalculators
          calculators={[
            {
              title: "Generator Fuel Consumption Calculator",
              description: "Estimate fuel use per hour and per day.",
              href: "/generator-fuel-consumption-calculator",
              category: "Fuel & Runtime",
            },
            {
              title: "What Size Generator Do I Need for My House?",
              description:
                "Portable vs. standby, transfer switches, and typical house load tiers.",
              href: "/what-size-generator-do-i-need-for-my-house",
              category: "Sizing Guide",
            },
            {
              title: "Refrigerator Generator Sizing Guide",
              description:
                "Running watts and startup surge for refrigerators and freezers.",
              href: "/what-size-generator-to-run-a-refrigerator",
              category: "Sizing Guide",
            },
            {
              title: "UPS Battery Backup Run-Time Hours Calculator",
              description:
                "Estimate battery runtime for a router, computer, or CPAP.",
              href: "/ups-battery-backup-calculator",
              category: "Battery Backup",
            },
            {
              title: "Watts to Amps Electrical Calculator",
              description:
                "Convert watts to amps for 120V and 240V circuits.",
              href: "/watts-to-amps-calculator",
              category: "Electrical Sizing",
            },
          ]}
        />
      </div>
    </CalculatorShell>
  );
};
