"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  calculateAmpsToWatts,
  ElectricalSystemType,
  ThreePhaseVoltageType,
  COMMON_CIRCUIT_VOLTAGES,
  AMPS_TO_WATTS_PRESETS,
  AMPS_TO_WATTS_FAQS,
  AMPS_TO_WATTS_REFERENCE_DATA,
  PresetCircuit,
} from "@/lib/calculators/amps-to-watts";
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
import { AlertCircle, HelpCircle, Table } from "lucide-react";

// Common breaker and service ratings shown in the reference table (values come from the lib).
const TABLE_AMPS: readonly number[] = [1, 3, 6, 10, 15, 20, 30, 40, 50, 100, 200];

export const AmpsToWattsCalculator: React.FC = () => {
  // Input states with sensible defaults (Standard US 15A @ 120V)
  const [currentAmps, setCurrentAmps] = useState<number>(15);
  const [voltage, setVoltage] = useState<number>(120);
  const [currentType, setCurrentType] = useState<ElectricalSystemType>("ac_single");
  const [voltageType, setVoltageType] = useState<ThreePhaseVoltageType>("line_to_line");
  const [powerFactor, setPowerFactor] = useState<number>(1.0);

  // Pure calculation
  const results = useMemo(() => {
    return calculateAmpsToWatts({
      currentAmps,
      voltage,
      currentType,
      voltageType,
      powerFactor,
    });
  }, [currentAmps, voltage, currentType, voltageType, powerFactor]);

  const handleReset = () => {
    setCurrentAmps(15);
    setVoltage(120);
    setCurrentType("ac_single");
    setVoltageType("line_to_line");
    setPowerFactor(1.0);
  };

  const handlePreset = (preset: PresetCircuit) => {
    setCurrentAmps(preset.amps);
    setVoltage(preset.voltage);
    setCurrentType(preset.system);
    if (preset.voltageType) setVoltageType(preset.voltageType);
    setPowerFactor(preset.pf);
  };

  const systemOptions = [
    { value: "ac_single", label: "AC Single-Phase (Residential & General)" },
    { value: "dc", label: "Direct Current (DC - Solar / Battery / Vehicle)" },
    { value: "ac_three", label: "AC Three-Phase (Commercial & Industrial)" },
  ];

  const threePhaseOptions = [
    { value: "line_to_line", label: "Line-to-Line (V_LL - 208V, 480V)" },
    { value: "line_to_neutral", label: "Line-to-Neutral (V_LN - 120V, 277V)" },
  ];

  return (
    <CalculatorShell
      title="Amps to Watts Electrical Calculator"
      badge="Electrical & Circuit Sizing"
      category="Electrical"
      calculatorSlug="amps-to-watts-calculator"
      description="Multiply amps by volts to get watts, and by power factor on AC circuits. Example: 15 amps at 120 volts is 1,800 watts."
      onReset={handleReset}
      inputSection={
        <div className="space-y-5">
          {/* Presets */}
          <div>
            <p className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Common Circuit &amp; Breaker Presets
            </p>
            <div className="flex flex-wrap gap-2">
              {AMPS_TO_WATTS_PRESETS.map((p) => {
                const isActive =
                  currentAmps === p.amps &&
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

          {/* Current & Voltage Input Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            <InputField
              id="currentAmps"
              label="Electrical Current"
              value={currentAmps}
              onChange={setCurrentAmps}
              unit="Amperes (A)"
              min={0}
              max={2000}
              step={1}
              helpText="Breaker rating or measured load current."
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
                {COMMON_CIRCUIT_VOLTAGES.map((v) => (
                  <button
                    key={v.value}
                    type="button"
                    onClick={() => setVoltage(v.value)}
                    className={`text-[11px] px-2.5 py-1 rounded border font-mono transition ${
                      voltage === v.value
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {v.value}V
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
              helpText="Use 1.0 for resistive loads such as heaters. For motors, enter the nameplate power factor (often 0.80 to 0.90)."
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
            primaryTitle="Calculated Real Power"
            primaryValue={results.isValid ? results.formattedWatts : "--"}
            primarySubtext={
              results.isValid
                ? `At ${voltage}V ${results.systemLabel} with ${currentAmps}A${
                    currentType !== "dc" ? ` (PF: ${powerFactor})` : ""
                  }`
                : "Awaiting valid electrical inputs"
            }
            stats={[
              {
                label: "Power in Kilowatts",
                value: results.isValid ? results.formattedKw : "--",
                subtext: "Standard equipment metric (kW)",
              },
              {
                label: "80% Continuous Ref (NEC)",
                value: results.isValid ? results.formattedContinuousWattsRef : "--",
                subtext: "Standard breakers for 3+ hr loads",
              },
              ...(results.apparentPowerVa !== undefined
                ? [
                    {
                      label: "Apparent Power",
                      value: results.formattedVa || `${results.apparentPowerVa} VA`,
                      subtext: "Total circulating line power (S)",
                    },
                  ]
                : []),
              {
                label: "Operating Voltage",
                value: `${voltage} V`,
                subtext: results.systemLabel,
              },
              {
                label: "Circuit Current",
                value: `${currentAmps} A`,
                subtext: "Nominal load amperage",
              },
            ]}
            warnings={results.warnings}
            hardwareMatchBar={
              <ResultHardwareMatchBar
                calculatorSlug="amps-to-watts-calculator"
                calculatedValue={typeof currentAmps === "number" ? currentAmps : Number(currentAmps) || 0}
              />
            }
          />

          {/* Sister tool */}
          <p className="text-sm text-slate-600 leading-relaxed">
            Know the load&apos;s wattage and need the current? Use the{" "}
            <Link href="/watts-to-amps-calculator" className="font-semibold text-blue-700 hover:text-blue-900 underline">
              Watts to Amps Calculator
            </Link>{" "}
            to size the breaker and wire.
          </p>

          {/* Continuous load limit */}
          <div className="bg-slate-50/80 rounded-2xl border border-slate-200/90 p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Continuous Load Limit (NEC 210.19 and 210.20)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              A continuous load runs for 3 hours or more. On standard breakers it should stay at or below 80% of the rating, such as 12A (1,440W) on a 15A, 120V circuit.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Loads that run under 3 hours can use the full rating, subject to receptacle limits. The 80% figure is a sizing rule, not proof the wiring is adequate.
            </p>
          </div>

        </div>
      }
    >
      {/* How to convert */}
      <section className="bg-white rounded-2xl border border-slate-200/80 p-6 md:p-8 space-y-6">
        <div className="space-y-3">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">
            How to Convert Amps to Watts
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Multiply current by voltage. On AC circuits, also multiply by the power factor (PF), because motors and some electronics draw current that does no useful work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm">DC circuits</h3>
            <p className="font-mono text-xs font-semibold text-blue-700">Watts = Amps × Volts</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Power factor does not apply to DC. Common in vehicles, batteries, and solar strings.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <h3 className="font-bold text-slate-900 text-sm">AC single-phase circuits</h3>
            <p className="font-mono text-xs font-semibold text-blue-700">Watts = Amps × Volts × PF</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Heaters and incandescent lamps have PF = 1.0. Motor loads are often 0.75 to 0.90.
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          Volts cannot be converted to watts on their own. You also need current (P = V × I) or resistance (P = V² ÷ R), since an outlet delivers no power until a load draws current.
        </p>

        {/* Reference table, generated from the calculator library */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2">
            <Table className="w-5 h-5 text-blue-600" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Amps to Watts Reference Table (12V DC, 120V, 240V)
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Values assume resistive loads (PF = 1). The 80% columns show the continuous-load limit for standard breakers.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <caption className="sr-only">
                Amps to watts for 12V DC, 120V AC, and 240V AC, with 80% continuous values
              </caption>
              <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">Amps</th>
                  <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">12V DC</th>
                  <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">120V AC</th>
                  <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">120V at 80%</th>
                  <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">240V AC</th>
                  <th scope="col" className="py-3 px-3 sm:px-4 whitespace-nowrap">240V at 80%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-600">
                {AMPS_TO_WATTS_REFERENCE_DATA.filter((row) => TABLE_AMPS.includes(row.amps)).map((row) => (
                  <tr key={row.amps} className="hover:bg-slate-50/70 transition-colors">
                    <th scope="row" className="py-2.5 px-3 sm:px-4 font-semibold text-slate-900 whitespace-nowrap font-mono">
                      {row.amps} A
                    </th>
                    <td className="py-2.5 px-3 sm:px-4 font-mono text-slate-700 whitespace-nowrap">
                      {row.dc12vWatts.toLocaleString("en-US", { maximumFractionDigits: 1 })} W
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 font-mono font-medium text-slate-900 whitespace-nowrap">
                      {row.ac120vWatts.toLocaleString("en-US", { maximumFractionDigits: 1 })} W
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 font-mono text-blue-700 whitespace-nowrap">
                      {row.ac120vContinuousWatts.toLocaleString("en-US", { maximumFractionDigits: 1 })} W
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 font-mono font-medium text-slate-900 whitespace-nowrap">
                      {row.ac240vWatts.toLocaleString("en-US", { maximumFractionDigits: 1 })} W
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 font-mono text-blue-700 whitespace-nowrap">
                      {row.ac240vContinuousWatts.toLocaleString("en-US", { maximumFractionDigits: 1 })} W
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            For three-phase circuits, use the{" "}
            <Link href="/three-phase-power-calculator" className="text-blue-600 hover:text-blue-800 underline font-medium">
              Three-Phase Power Calculator
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Formula & Methodology Section */}
      <FormulaSection
        formulaDisplay={
          currentType === "dc"
            ? "P = I × V"
            : currentType === "ac_single"
            ? "P = I × V × PF  |  Apparent Power: S = I × V"
            : voltageType === "line_to_line"
            ? "P = √3 × V_LL × I × PF  |  Apparent Power: S = √3 × V_LL × I"
            : "P = 3 × V_LN × I × PF  |  Apparent Power: S = 3 × V_LN × I"
        }
        description="Real power in watts equals current times voltage. On AC circuits, power factor scales the result because current and voltage can be out of phase. Three-phase circuits add a square root of 3 factor on line-to-line voltage."
        variables={[
          { symbol: "P", name: "Real Power", unit: "Watts (W)", description: "Power that does useful work or makes heat." },
          { symbol: "I", name: "Current", unit: "Amperes (A)", description: "Current flowing through the conductor." },
          { symbol: "V", name: "Voltage", unit: "Volts (V)", description: "DC voltage or AC RMS voltage." },
          { symbol: "PF", name: "Power Factor", unit: "Decimal (0.1 to 1.0)", description: "Real power divided by apparent power. Resistive heating is 1.0." },
          { symbol: "S", name: "Apparent Power", unit: "Volt-Amperes (VA)", description: "RMS voltage times RMS current." },
        ]}
        notes={[
          "Three-phase results assume equal current on all three phases.",
          "Resistive loads such as baseboard heat run at PF 1.0. Motors and compressors often run between 0.75 and 0.90.",
        ]}
      />

      {/* Worked Examples Section */}
      <WorkedExampleSection
        title="Worked Example: 15A, 120V Circuit"
        scenario="How many watts can a standard 15A, 120V branch circuit carry?"
        steps={[
          {
            stepNumber: 1,
            title: "Convert amps to watts",
            calculation: "P = 15 A × 120 V × 1.0 = 1,800 W",
            explanation: "A resistive load uses PF = 1.0, so the breaker rating times voltage is the maximum power.",
          },
          {
            stepNumber: 2,
            title: "Apply the continuous-load limit",
            calculation: "1,800 W × 0.80 = 1,440 W (12 A)",
            explanation: "NEC 210.19(A)(1) and 210.20(A) size standard breakers at 125% of a continuous load, which caps a continuous load at 80% of the rating.",
          },
        ]}
        conclusion="The circuit carries up to 1,800 W for short-duration loads and 1,440 W for loads that run 3 hours or more."
      />

      {/* Assumptions Section */}
      <AssumptionsSection
        title="Assumptions"
        impactHeader="Effect on Wattage"
        description="Three inputs change the answer most:"
        assumptions={[
          {
            parameter: "Power Factor",
            defaultVal: "1.0",
            realisticRange: "0.75 to 1.0",
            impact: "A lower power factor reduces real watts for the same current. Apparent power (VA) stays the same.",
          },
          {
            parameter: "Continuous Load Limit",
            defaultVal: "80% of breaker rating",
            realisticRange: "80% to 100%",
            impact: "Applies to loads running 3 hours or more on standard breakers. Shorter loads and 100%-rated assemblies can use more.",
          },
          {
            parameter: "Three-Phase Balance",
            defaultVal: "Balanced",
            realisticRange: "98% to 100%",
            impact: "Unbalanced loads draw different currents on each phase, so the single-current formula is less exact.",
          },
        ]}
      />

      {/* Safety Disclaimer */}
      <DisclaimerSection
        title="Electrical Code & Safety Disclaimer"
        points={[
          "This calculator does the arithmetic on the values you enter. It does not approve breaker ratings, wiring, or any installation.",
          "Safe continuous wattage also depends on conductor gauge, terminal temperature ratings (60°C/75°C), ambient temperature, and local code amendments.",
          "These are preliminary estimates. Check the current NEC (NFPA 70) and have a licensed electrician verify any installation.",
        ]}
      />

      {/* Native Semantic FAQ Section */}
      <FaqSection faqs={AMPS_TO_WATTS_FAQS} />

      {/* Related Calculators */}
      <RelatedCalculators
        calculators={[
          {
            title: "Watts to Amps Calculator",
            description: "Find the current a load draws, then pick a breaker and wire.",
            href: "/watts-to-amps-calculator",
            category: "Electrical",
          },
          {
            title: "Three Phase Power Calculator",
            description: "Real power, apparent power, and line current for three-phase loads.",
            href: "/three-phase-power-calculator",
            category: "Electrical",
          },
          {
            title: "Voltage Drop Calculator",
            description: "Voltage drop and percentage loss on DC and AC wire runs.",
            href: "/voltage-drop-calculator",
            category: "Electrical",
          },
          {
            title: "15-Amp vs 20-Amp Circuit Wattage Guide",
            description: "Breaker capacity, the 80% continuous-load rule, and 14 AWG vs 12 AWG wire.",
            href: "/how-many-watts-can-a-15-amp-or-20-amp-circuit-handle",
            category: "Circuit Sizing",
          },
          {
            title: "Generator Size Calculator",
            description: "Running and starting watts for portable and standby generators.",
            href: "/generator-size-calculator",
            category: "Generator Sizing",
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
