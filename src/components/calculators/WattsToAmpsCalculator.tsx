"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  calculateWattsToAmps,
  ElectricalSystemType,
  ThreePhaseVoltageType,
  COMMON_CIRCUIT_VOLTAGES,
  WATTS_TO_AMPS_PRESETS,
  WATTS_TO_AMPS_FAQS,
  WATTS_TO_AMPS_REFERENCE_DATA,
  PresetAppliance,
} from "@/lib/calculators/watts-to-amps";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { ResultCard } from "@/components/ui/ResultCard";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { FormulaSection } from "@/components/calculators/FormulaSection";
import { WorkedExampleSection } from "@/components/calculators/WorkedExampleSection";
import { AssumptionsSection } from "@/components/calculators/AssumptionsSection";
import { DisclaimerSection } from "@/components/calculators/DisclaimerSection";
import { FaqSection } from "@/components/calculators/FaqSection";
import { RelatedCalculators } from "@/components/calculators/RelatedCalculators";
import { ResultHardwareMatchBar } from "@/components/monetization/ResultHardwareMatchBar";
import { AlertCircle, Table } from "lucide-react";

// Common appliance wattages shown in the reference table, with a typical load for each.
// The amp values come from WATTS_TO_AMPS_REFERENCE_DATA in the lib.
const TABLE_LOADS: Record<number, string> = {
  100: "Laptop or TV",
  300: "Desktop PC",
  1000: "Small microwave",
  1200: "Microwave",
  1500: "Space heater",
  1800: "Limit of a 15A, 120V circuit",
  2400: "Limit of a 20A, 120V circuit",
  3600: "30A at 120V RV inlet",
  5000: "Electric dryer",
  7200: "30A at 240V circuit",
};

export const WattsToAmpsCalculator: React.FC = () => {
  // Input states with sensible defaults
  const [powerWatts, setPowerWatts] = useState<number>(1200);
  const [voltage, setVoltage] = useState<number>(120);
  const [currentType, setCurrentType] = useState<ElectricalSystemType>("ac_single");
  const [voltageType, setVoltageType] = useState<ThreePhaseVoltageType>("line_to_line");
  const [powerFactor, setPowerFactor] = useState<number>(1.0);

  // Pure calculation
  const results = useMemo(() => {
    return calculateWattsToAmps({
      powerWatts,
      voltage,
      currentType,
      voltageType,
      powerFactor,
    });
  }, [powerWatts, voltage, currentType, voltageType, powerFactor]);

  const handleReset = () => {
    setPowerWatts(1200);
    setVoltage(120);
    setCurrentType("ac_single");
    setVoltageType("line_to_line");
    setPowerFactor(1.0);
  };

  const handlePreset = (preset: PresetAppliance) => {
    setPowerWatts(preset.watts);
    setVoltage(preset.voltage);
    setCurrentType(preset.system);
    setPowerFactor(preset.pf);
  };

  const systemOptions = [
    { value: "ac_single", label: "AC Single-Phase (Residential)" },
    { value: "dc", label: "Direct Current (DC - Solar / Battery)" },
    { value: "ac_three", label: "AC Three-Phase (Commercial)" },
  ];

  const threePhaseOptions = [
    { value: "line_to_line", label: "Line-to-Line (V_LL: 208V, 480V)" },
    { value: "line_to_neutral", label: "Line-to-Neutral (V_LN: 120V, 277V)" },
  ];

  return (
    <CalculatorShell
      title="Watts to Amps Electrical Calculator"
      badge="Electrical & Current Sizing"
      category="Electrical"
      calculatorSlug="watts-to-amps-calculator"
      description="Divide watts by volts (and by power factor on AC circuits) to get amps. Example: a 1,500 watt heater on 120 volts draws 12.5 amps."
      onReset={handleReset}
      inputSection={
        <div className="space-y-5">
          {/* Presets */}
          <div>
            <p className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Common Load Presets
            </p>
            <div className="flex flex-wrap gap-2">
              {WATTS_TO_AMPS_PRESETS.map((p) => {
                const isActive =
                  powerWatts === p.watts &&
                  voltage === p.voltage &&
                  currentType === p.system;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => handlePreset(p)}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition ${
                      isActive
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* System Selection */}
          <SelectField
            id="currentType"
            label="Electrical System"
            value={currentType}
            options={systemOptions}
            onChange={(val) => setCurrentType(val as ElectricalSystemType)}
            helpText={
              currentType === "dc"
                ? "DC has no phase shift, so power factor is 1.0."
                : currentType === "ac_three"
                ? "Assumes a balanced three-phase system."
                : "Standard single-phase AC for homes and light commercial circuits."
            }
          />

          {/* Power Input & Voltage Input (Responsive 2-column grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            <InputField
              id="powerWatts"
              label="Real Power"
              value={powerWatts}
              onChange={setPowerWatts}
              unit="Watts (W)"
              min={0}
              max={500000}
              step={50}
              helpText="Power the equipment draws, from its nameplate."
              required
            />

            {/* Voltage Input + Quick Select Buttons */}
            <div className="space-y-2">
              <InputField
                id="voltage"
                label="Operating Voltage"
                value={voltage}
                onChange={setVoltage}
                unit="Volts (V)"
                min={1}
                max={1000}
                step={1}
                helpText="Nominal circuit voltage."
                required
              />

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] font-semibold text-slate-500 mr-1">Quick Select:</span>
                {[12, 24, 48, 120, 208, 240, 277, 480].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVoltage(v)}
                    className={`text-[11px] px-2.5 py-1 rounded border font-mono transition ${
                      voltage === v
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {v}V
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* AC Parameters: Three-Phase Reference & Power Factor */}
          {currentType === "ac_three" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
              <SelectField
                id="voltageType"
                label="Three-Phase Voltage Reference"
                value={voltageType}
                options={threePhaseOptions}
                onChange={(val) => setVoltageType(val as ThreePhaseVoltageType)}
                helpText="Line-to-line is measured across two phases; line-to-neutral from one phase to neutral."
              />
              <InputField
                id="powerFactor"
                label="Power Factor (PF)"
                value={powerFactor}
                onChange={setPowerFactor}
                unit="0.1 to 1.0"
                min={0.1}
                max={1.0}
                step={0.05}
                helpText="Use 1.0 for resistive loads, or the nameplate PF."
              />
            </div>
          ) : currentType !== "dc" ? (
            <InputField
              id="powerFactor"
              label="Power Factor (PF)"
              value={powerFactor}
              onChange={setPowerFactor}
              unit="0.1 to 1.0"
              min={0.1}
              max={1.0}
              step={0.05}
              helpText="Use 1.0 for resistive loads such as heaters. Otherwise enter the nameplate power factor."
            />
          ) : null}

          {/* Non-Silent Validation Errors */}
          {results.errors.length > 0 && (
            <div role="alert" aria-live="polite" className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-2">
              <div className="flex items-center gap-2 text-red-800 font-bold text-xs uppercase tracking-wider">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>Input Validation Notice</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-red-700">
                {results.errors.map((err, idx) => (
                  <li key={idx}>{err.message}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      }
      resultSection={
        <div className="space-y-6">
          <ResultCard
            icon="zap"
            primaryTitle="Calculated Electrical Current"
            primaryValue={results.isValid ? results.formattedCurrent : "--"}
            primarySubtext={
              results.isValid
                ? `Under ${voltage}V ${results.systemLabel}${
                    currentType !== "dc" ? ` (PF: ${powerFactor})` : ""
                  }`
                : "Awaiting valid electrical inputs"
            }
            stats={[
              {
                label: "125% Continuous Reference",
                value: results.isValid ? `${results.continuousLoadRefAmps} A` : "--",
                subtext: "Breaker sizing basis for loads running 3+ hrs",
              },
              ...(results.apparentPowerVa !== undefined
                ? [
                    {
                      label: "Apparent Power",
                      value: results.apparentPowerVa,
                      unit: "VA",
                      subtext: "Total circulating power",
                    },
                  ]
                : []),
              {
                label: "Operating Voltage",
                value: `${voltage} V`,
                subtext: results.systemLabel,
              },
              {
                label: "Real Load Power",
                value: `${powerWatts} W`,
                subtext: `${(powerWatts / 1000).toFixed(2)} kW`,
              },
            ]}
            warnings={results.warnings}
            hardwareMatchBar={
              <ResultHardwareMatchBar
                calculatorSlug="watts-to-amps-calculator"
                calculatedValue={results.isValid ? results.currentAmps : 0}
              />
            }
          />

          {/* Sister tool and wire note */}
          <p className="text-sm text-slate-600 leading-relaxed">
            Starting from a breaker rating and want the watts? Use the{" "}
            <Link href="/amps-to-watts-calculator" className="font-semibold text-blue-700 hover:text-blue-900 underline">
              Amps to Watts Calculator
            </Link>
            .
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Amps alone do not set wire gauge. Run length, insulation temperature rating, and bundling also matter, so check long runs with the{" "}
            <Link href="/voltage-drop-calculator" className="font-semibold text-blue-700 hover:text-blue-900 underline">
              Voltage Drop Calculator
            </Link>
            .
          </p>
        </div>
      }
    >
      {/* Formula & Methodology Section */}
      <FormulaSection
        formulaDisplay={
          currentType === "dc"
            ? "I = P / V"
            : currentType === "ac_single"
            ? "I = P / ( V × PF )"
            : voltageType === "line_to_line"
            ? "I = P / ( √3 × V_LL × PF )  [Balanced System]"
            : "I = P / ( 3 × V_LN × PF )  [Balanced System]"
        }
        description="Current equals power divided by voltage. On AC circuits, a power factor below 1.0 raises the current needed to deliver the same real power."
        variables={[
          { symbol: "I", name: "Current", unit: "Amperes (A)", description: "Current the load draws from the circuit." },
          { symbol: "P", name: "Real Power", unit: "Watts (W)", description: "Power that does useful work or makes heat." },
          { symbol: "V", name: "Voltage", unit: "Volts (V)", description: "DC voltage or AC RMS voltage." },
          { symbol: "PF", name: "Power Factor", unit: "Decimal (0.1 to 1.0)", description: "Real power divided by apparent power. Resistive heating is 1.0." },
        ]}
        notes={[
          "Three-phase results assume equal current on all three phases.",
          "Power factor defaults to 1.0. Use the nameplate value for motors and compressors.",
        ]}
      />

      {/* Worked Examples Section */}
      <WorkedExampleSection
        title="Worked Example: 1,500W Space Heater"
        scenario="What breaker does a 1,500W heater on a 120V circuit need if it runs for hours?"
        steps={[
          {
            stepNumber: 1,
            title: "Find the current",
            calculation: "I = 1,500 W / (120 V × 1.0) = 12.50 A",
            explanation: "A heating element is resistive, so PF = 1.0.",
          },
          {
            stepNumber: 2,
            title: "Size for a continuous load",
            calculation: "12.50 A × 1.25 = 15.63 A",
            explanation: "NEC 210.19(A)(1) and 210.20(A) size standard breakers at 125% of a continuous load. 15.63 A exceeds a 15A breaker, so the next standard size is 20A.",
          },
        ]}
        conclusion="The heater draws 12.50 A. Run for 3 hours or more, it needs a 20A circuit. For short use, a 15A circuit carries it."
      />

      {/* Inverter DC draw */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 md:p-7 space-y-4">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">
          Inverter DC Amps: Battery Current for an AC Load
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          An inverter loses some power as heat, so the battery supplies more than the AC load. Divide by battery voltage and inverter efficiency, typically 85% to 92%.
        </p>

        <div className="bg-slate-900 text-white p-4 rounded-xl font-mono text-xs sm:text-sm space-y-1">
          <div className="text-emerald-400 font-bold text-sm sm:text-base">
            I_DC = P_AC ÷ ( V_DC × Efficiency )
          </div>
          <div className="text-white font-semibold text-xs pt-1">
            1,200 W ÷ ( 12 V × 0.90 ) = 111.1 A DC
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <span className="font-bold text-slate-800">12V bank:</span> about 111 A DC for the same 1,200W load.
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <span className="font-bold text-slate-800">24V bank:</span> about 55.6 A DC, half the current and a quarter of the I²R heat.
          </div>
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
            <span className="font-bold text-slate-800">48V bank:</span> about 27.8 A DC.
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          Add the inverter&apos;s idle draw and any motor starting surge when sizing battery fuses and cable.
        </p>
      </section>

      {/* Reference table, generated from the calculator library */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 md:p-8 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">
              Watts to Amps Reference Table
            </h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Values assume resistive loads (PF = 1). The 125% columns are the current to size a breaker for when the load runs 3 hours or more.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <caption className="sr-only">
              Watts to amps for 12V DC, 120V AC, and 240V AC, with 125% continuous values
            </caption>
            <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">Watts</th>
                <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">Typical load</th>
                <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">12V DC</th>
                <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">120V AC</th>
                <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">240V AC</th>
                <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">120V at 125%</th>
                <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">240V at 125%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-600">
              {WATTS_TO_AMPS_REFERENCE_DATA.filter((row) => row.watts in TABLE_LOADS).map((row) => (
                <tr key={row.watts} className="hover:bg-slate-50/70 transition-colors">
                  <th scope="row" className="py-2.5 px-3 sm:px-4 font-semibold text-slate-900 whitespace-nowrap font-mono">
                    {row.watts.toLocaleString("en-US")} W
                  </th>
                  <td className="py-2.5 px-3 sm:px-4 text-slate-600">{TABLE_LOADS[row.watts]}</td>
                  <td className="py-2.5 px-3 sm:px-4 font-mono text-slate-700 whitespace-nowrap">
                    {row.dc12vAmps.toFixed(2)} A
                  </td>
                  <td className="py-2.5 px-3 sm:px-4 font-mono font-medium text-slate-900 whitespace-nowrap">
                    {row.ac120vAmps.toFixed(2)} A
                  </td>
                  <td className="py-2.5 px-3 sm:px-4 font-mono font-medium text-slate-900 whitespace-nowrap">
                    {row.ac240vAmps.toFixed(2)} A
                  </td>
                  <td className="py-2.5 px-3 sm:px-4 font-mono text-blue-700 whitespace-nowrap">
                    {row.ac120vContinuousAmps.toFixed(2)} A
                  </td>
                  <td className="py-2.5 px-3 sm:px-4 font-mono text-blue-700 whitespace-nowrap">
                    {row.ac240vContinuousAmps.toFixed(2)} A
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Assumptions Section */}
      <AssumptionsSection
        title="Assumptions"
        impactHeader="Effect on Current"
        description="Three inputs change the answer most:"
        assumptions={[
          {
            parameter: "Power Factor",
            defaultVal: "1.0",
            realisticRange: "0.75 to 1.0",
            impact: "A lower power factor raises the current needed to deliver the same real watts.",
          },
          {
            parameter: "Continuous Load Factor",
            defaultVal: "125%",
            realisticRange: "100% or 125%",
            impact: "Applies to loads running 3 hours or more on standard breakers (NEC Article 100, 210.20).",
          },
          {
            parameter: "Three-Phase Balance",
            defaultVal: "Balanced",
            realisticRange: "98% to 100%",
            impact: "Unbalanced loads give unequal line currents and neutral current.",
          },
        ]}
      />

      {/* Safety Disclaimer */}
      <DisclaimerSection
        title="Electrical Code & Safety Disclaimer"
        points={[
          "This calculator does the arithmetic on the values you enter. It does not verify breaker compatibility, conductor ampacity, or installation safety.",
          "Breaker and wire selection also depend on terminal temperature ratings (60°C/75°C/90°C), conductor bundling, ambient temperature, and local code amendments.",
          "These are preliminary estimates. Check the current NEC (NFPA 70) and have a licensed electrician verify any installation.",
        ]}
      />

      {/* FAQ Section */}
      <FaqSection faqs={WATTS_TO_AMPS_FAQS} />

      {/* Related Calculators */}
      <RelatedCalculators
        calculators={[
          {
            title: "Amps to Watts Calculator",
            description: "Find the watts a breaker or circuit can deliver.",
            href: "/amps-to-watts-calculator",
            category: "Electrical Circuits",
          },
          {
            title: "Three Phase Power Calculator",
            description: "Real power, apparent power, and line current for three-phase loads.",
            href: "/three-phase-power-calculator",
            category: "Electrical Circuits",
          },
          {
            title: "Voltage Drop Calculator",
            description: "Voltage drop and percentage loss on DC and AC wire runs.",
            href: "/voltage-drop-calculator",
            category: "Electrical Circuits",
          },
          {
            title: "UPS & Battery Backup Run-Time Calculator",
            description: "Run time for battery backups and UPS systems.",
            href: "/ups-battery-backup-calculator",
            category: "UPS & Battery",
          },
          {
            title: "Generator Size Calculator",
            description: "Running and starting watts for portable and standby generators.",
            href: "/generator-size-calculator",
            category: "Generator Sizing",
          },
          {
            title: "What Size Generator to Run a Refrigerator?",
            description: "How refrigerator nameplate amps become running and starting watts.",
            href: "/what-size-generator-to-run-a-refrigerator",
            category: "Sizing Guide",
          },
          {
            title: "More Electrical & Power Calculators",
            description: "Browse every calculator on CalcMyPower.",
            href: "/calculators",
            category: "Directory",
          },
        ]}
      />
    </CalculatorShell>
  );
};
