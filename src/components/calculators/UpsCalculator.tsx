"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  calculateUpsRuntime,
  CHEMISTRY_DEFAULTS,
  COMMON_BATTERY_VOLTAGES,
  BatteryChemistry,
} from "@/lib/calculators/ups-runtime";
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
import { asWatts } from "@/lib/monetization/product-picks";

interface PresetAppliance {
  label: string;
  watts: number;
  description: string;
}

const PRESETS: PresetAppliance[] = [
  { label: "Home Office (Laptop + Wi-Fi + Monitor)", watts: 120, description: "Typical laptop and router" },
  { label: "Gaming PC + Monitor", watts: 450, description: "Mid-to-high end rig under load" },
  { label: "Wi-Fi Router & Modem", watts: 30, description: "Network keeping internet alive" },
  { label: "Medical CPAP Machine", watts: 60, description: "Without heated humidifier" },
  { label: "Home Server / NAS Rack", watts: 250, description: "Small 2U server + switches" },
  { label: "Refrigerator (Cycle Average)", watts: 180, description: "Standard modern kitchen fridge" },
];

interface UpsRuntimeRow {
  ratingVa: string;
  ratingWatts: string;
  internalBattery: string;
  router20w: string;
  cpap45w: string;
  workstation100w: string;
  gamingPc350w: string;
}

const UPS_RUNTIME_DATA: UpsRuntimeRow[] = [
  { ratingVa: "450 VA", ratingWatts: "255 W", internalBattery: "1x 12V 5Ah (60 Wh)", router20w: "1 hr 45 min", cpap45w: "40 min", workstation100w: "14 min", gamingPc350w: "Overload" },
  { ratingVa: "600 VA", ratingWatts: "360 W", internalBattery: "1x 12V 7Ah (84 Wh)", router20w: "2 hrs 20 min", cpap45w: "1 hr 0 min", workstation100w: "20 min", gamingPc350w: "4 min" },
  { ratingVa: "850 VA", ratingWatts: "510 W", internalBattery: "1x 12V 9Ah (108 Wh)", router20w: "3 hrs 15 min", cpap45w: "1 hr 20 min", workstation100w: "32 min", gamingPc350w: "7 min" },
  { ratingVa: "1000 VA", ratingWatts: "600 W", internalBattery: "2x 12V 7Ah (168 Wh)", router20w: "5 hrs 0 min", cpap45w: "2 hrs 10 min", workstation100w: "50 min", gamingPc350w: "13 min" },
  { ratingVa: "1350 VA", ratingWatts: "810 W", internalBattery: "2x 12V 7.2Ah (172 Wh)", router20w: "5 hrs 30 min", cpap45w: "2 hrs 25 min", workstation100w: "58 min", gamingPc350w: "16 min" },
  { ratingVa: "1500 VA", ratingWatts: "900 W", internalBattery: "2x 12V 9Ah (216 Wh)", router20w: "7 hrs 0 min", cpap45w: "3 hrs 0 min", workstation100w: "1 hr 18 min", gamingPc350w: "20 min" },
  { ratingVa: "2000 VA", ratingWatts: "1,400 W", internalBattery: "4x 12V 7Ah (336 Wh)", router20w: "11 hrs 0 min", cpap45w: "5 hrs 0 min", workstation100w: "2 hrs 15 min", gamingPc350w: "36 min" },
];


export const UpsCalculator: React.FC = () => {
  // Calculator Input State with realistic defaults
  const [loadWatts, setLoadWatts] = useState<number>(150);
  const [batteryVoltage, setBatteryVoltage] = useState<number>(12);
  const [batteryCapacityAh, setBatteryCapacityAh] = useState<number>(100);
  const [batteryChemistry, setBatteryChemistry] = useState<BatteryChemistry>("lifepo4");
  const [inverterEfficiency, setInverterEfficiency] = useState<number>(85);
  const [powerFactor, setPowerFactor] = useState<number>(0.8);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  // Calculation memoized using pure calculation logic
  const results = useMemo(() => {
    return calculateUpsRuntime({
      loadWatts,
      batteryVoltage,
      batteryCapacityAh,
      batteryChemistry,
      inverterEfficiency: inverterEfficiency / 100,
      powerFactor,
    });
  }, [
    loadWatts,
    batteryVoltage,
    batteryCapacityAh,
    batteryChemistry,
    inverterEfficiency,
    powerFactor,
  ]);

  const handleReset = () => {
    setLoadWatts(150);
    setBatteryVoltage(12);
    setBatteryCapacityAh(100);
    setBatteryChemistry("lifepo4");
    setInverterEfficiency(85);
    setPowerFactor(0.8);
  };

  const chemistryOptions = Object.entries(CHEMISTRY_DEFAULTS).map(([key, item]) => ({
    value: key,
    label: item.name,
    sublabel: `${Math.round(item.defaultDoD * 100)}% DoD`,
  }));

  const voltageOptions = COMMON_BATTERY_VOLTAGES.map((v) => ({
    value: v.toString(),
    label: `${v} Volts (DC)`,
  }));

  const batterySearchLabel =
    batteryChemistry === "lead_acid"
      ? `${batteryVoltage}V ${batteryCapacityAh}Ah Deep-Cycle AGM Batteries`
      : `${batteryVoltage}V ${batteryCapacityAh}Ah Deep-Cycle LiFePO4 Batteries`;

  const batterySearchRaw =
    batteryChemistry === "lead_acid"
      ? `${batteryVoltage}V ${batteryCapacityAh}Ah AGM deep cycle battery`
      : `${batteryVoltage}V ${batteryCapacityAh}Ah LiFePO4 battery`;

  const inverterSearchRaw = `${batteryVoltage}V pure sine wave inverter ${results.recommendedInverterWatts}W`;

  return (
    <CalculatorShell
      title="UPS & Battery Backup Run-Time Calculator"
      badge="Uninterruptible Power Supply Hours"
      category="UPS & Battery"
      calculatorSlug="ups-battery-backup-calculator"
      description="Runtime in hours = battery Wh × depth of discharge × inverter efficiency ÷ load watts. Example: a 12V 100Ah LiFePO4 battery (1,200 Wh) at 85% DoD and 85% efficiency runs a 130W load for about 6.7 hours."
      onReset={handleReset}
      inputSection={
        <div className="space-y-5">
          {/* Quick Preset Selector */}
          <div>
            <p className="block text-xs font-semibold text-slate-700 mb-2">
              Quick Appliance Presets
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setLoadWatts(preset.watts)}
                  className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition ${
                    loadWatts === preset.watts
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {preset.label} ({preset.watts}W)
                </button>
              ))}
            </div>
          </div>

          {/* Primary Inputs */}
          <InputField
            id="loadWatts"
            label="Total Appliance Power / Load"
            value={loadWatts}
            onChange={setLoadWatts}
            unit="Watts (W)"
            min={0}
            max={20000}
            step={10}
            helpText="Enter the total running wattage of all connected devices."
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectField
              id="batteryVoltage"
              label="Battery Bank Voltage"
              value={batteryVoltage.toString()}
              options={voltageOptions}
              onChange={(val) => setBatteryVoltage(Number(val))}
              helpText="Most standalone UPS units use 12V or 24V banks."
            />

            <InputField
              id="batteryCapacityAh"
              label="Battery Capacity"
              value={batteryCapacityAh}
              onChange={setBatteryCapacityAh}
              unit="Amp-Hours (Ah)"
              min={1}
              max={2000}
              step={5}
              helpText="Amp-hour (Ah) rating printed on your battery label."
              required
            />
          </div>

          <SelectField
            id="batteryChemistry"
            label="Battery Chemistry & Type"
            value={batteryChemistry}
            options={chemistryOptions}
            onChange={(val) => setBatteryChemistry(val as BatteryChemistry)}
            helpText={CHEMISTRY_DEFAULTS[batteryChemistry]?.description}
          />

          {/* Advanced Accordion Toggle */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="min-h-6 py-1 text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <span>{showAdvanced ? "− Hide Advanced Settings" : "+ Show Inverter & Efficiency Settings"}</span>
            </button>
          </div>

          {showAdvanced && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                <InputField
                  id="inverterEfficiency"
                  label="Inverter Conversion Efficiency"
                  value={inverterEfficiency}
                  onChange={setInverterEfficiency}
                  unit="%"
                  min={50}
                  max={99}
                  step={1}
                  helpText="Standard modern pure sine wave inverters operate between 85% and 92% efficiency."
                />

                <InputField
                  id="powerFactor"
                  label="Load Power Factor (PF)"
                  value={powerFactor}
                  onChange={setPowerFactor}
                  min={0.5}
                  max={1.0}
                  step={0.05}
                  helpText="Typically 0.8 for computer power supplies and electronic equipment; 1.0 for resistive heating."
                />
              </div>
            </div>
          )}
        </div>
      }
      resultSection={
        <div className="space-y-6">
          <ResultCard
            icon="clock"
            primaryTitle="Estimated Backup Run-Time"
            primaryValue={results.formattedRuntime}
            primarySubtext={`Under continuous ${loadWatts}W load at ${results.usedDoDPercent}% Depth of Discharge`}
            stats={[
              {
                label: "Usable AC Energy",
                value: results.usableWh,
                unit: "Wh",
                subtext: `${results.usableKwh} kWh delivered`,
              },
              {
                label: "Total Stored Capacity",
                value: results.totalStoredWh,
                unit: "Wh",
                subtext: `At ${batteryVoltage}V nominal`,
              },
              {
                label: "DC Current Draw",
                value: results.dcCurrentAmps,
                unit: "Amps (A)",
                subtext: "From battery terminals",
              },
              {
                label: "Min. Recommended Inverter",
                value: results.recommendedInverterWatts,
                unit: "Watts",
                subtext: `${results.recommendedInverterVa} VA (1.25× planning margin)`,
              },
            ]}
            warnings={results.warnings}
            batteryNote={`Calculated using ${results.usedEfficiencyPercent}% inverter efficiency.`}
            hardwareMatchBar={
              <ResultHardwareMatchBar
                calculatorSlug="ups-battery-backup-calculator"
                calculatedValue={loadWatts}
                productRequirement={{
                  kind: "ups",
                  loadWatts: asWatts(loadWatts),
                }}
              />
            }
          />
        </div>
      }
    >
      {/* Supporting Content Sections */}
      <FormulaSection
        formulaDisplay="T (Hours) = [ V (Volts) × Ah (Amp-Hours) × DoD (%) × η (%) ] / P (Watts)"
        description="Runtime is the usable battery energy divided by the load. Usable energy is stored energy reduced by the safe discharge limit and by inverter losses."
        variables={[
          {
            symbol: "T",
            name: "Run-Time Duration",
            unit: "Hours",
            description: "How long the battery can sustain the load before low-voltage cutoff.",
          },
          {
            symbol: "V",
            name: "Nominal Battery Voltage",
            unit: "Volts (V)",
            description: "DC voltage of the battery pack, typically 12V, 24V, or 48V.",
          },
          {
            symbol: "Ah",
            name: "Battery Capacity",
            unit: "Amp-Hours (Ah)",
            description: "Rated charge capacity printed on the battery.",
          },
          {
            symbol: "DoD",
            name: "Depth of Discharge",
            unit: "Decimal (0.50-0.85)",
            description: "Usable fraction of capacity. This calculator uses 50% for lead-acid/AGM and 85% for LiFePO4.",
          },
          {
            symbol: "η",
            name: "Inverter Efficiency",
            unit: "Decimal (0.80-0.95)",
            description: "Losses converting DC battery power to AC. The default is 85%.",
          },
          {
            symbol: "P",
            name: "Connected Load",
            unit: "Watts (W)",
            description: "Total continuous real power of all connected equipment.",
          },
        ]}
        notes={[
          "Peukert's effect: lead-acid batteries deliver less capacity under heavy loads, so the formula overestimates runtime at high discharge rates.",
          "Idle draw: an inverter uses some power even with no load, which shortens runtime on small loads.",
        ]}
      />

      <WorkedExampleSection
        scenario="A home office user needs to keep a laptop (65W), dual monitors (50W), and a fiber Wi-Fi router (15W) running during a blackout using a 12V 100Ah LiFePO4 battery bank and an 85% efficient pure sine wave inverter."
        steps={[
          {
            stepNumber: 1,
            title: "Calculate Total Load in Watts",
            calculation: "P = 65W + 50W + 15W = 130 Watts",
            explanation: "Add the labeled continuous wattage of every connected device.",
          },
          {
            stepNumber: 2,
            title: "Calculate Total Stored Energy",
            calculation: "E_total = 12V × 100Ah = 1,200 Watt-hours (Wh)",
            explanation: "Multiply battery voltage by amp-hours.",
          },
          {
            stepNumber: 3,
            title: "Calculate Usable AC Energy Delivered",
            calculation: "E_usable = 1,200 Wh × 0.85 (DoD) × 0.85 (Efficiency) = 867 Wh",
            explanation: "Apply the 85% LiFePO4 discharge limit and 85% inverter efficiency.",
          },
          {
            stepNumber: 4,
            title: "Determine Run-Time Hours",
            calculation: "Runtime = 867 Wh / 130 Watts = 6.67 Hours",
            explanation: "Divide usable watt-hours by load watts: about 6 hours 40 minutes.",
          },
        ]}
        conclusion="The battery should carry the 130W home office load for about 6 hours 40 minutes."
      />

      <AssumptionsSection
        impactHeader="Impact on Runtime"
        description="Discharge rate, chemistry, inverter losses, and temperature all change runtime."
        assumptions={[
          {
            parameter: "Lead-Acid Safe DoD",
            defaultVal: "50%",
            realisticRange: "40% - 50%",
            impact: "Deeper discharges shorten lead-acid battery life.",
          },
          {
            parameter: "LiFePO4 Safe DoD",
            defaultVal: "85%",
            realisticRange: "80% - 90%",
            impact: "LiFePO4 tolerates deeper discharge than lead-acid. Check the manufacturer's limit.",
          },
          {
            parameter: "Inverter Conversion Efficiency",
            defaultVal: "85%",
            realisticRange: "80% - 92%",
            impact: "A less efficient inverter wastes more energy as heat and shortens runtime.",
          },
          {
            parameter: "Ambient Temperature",
            defaultVal: "77°F (25°C)",
            realisticRange: "32°F - 104°F",
            impact: "Cold weather reduces usable battery capacity, especially for lead-acid.",
          },
        ]}
      />

      <DisclaimerSection />

      {/* Contextual Inverter Sizing Cross-Link */}
      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <span className="font-bold">Need to size your power inverter for battery backup?</span>{" "}
          <span>Verify continuous wattage and motor startup surge headroom with our dedicated tool:</span>
        </div>
        <Link
          href="/inverter-size-calculator"
          className="font-bold text-blue-700 hover:text-blue-900 underline inline-flex items-center gap-1 shrink-0"
        >
          <span>Inverter Size Calculator</span>
        </Link>
      </div>
      {/* Master UPS Runtime Lookup Table */}
      <section className="bg-white rounded-lg border border-slate-200 p-6 md:p-8 shadow-sm space-y-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            UPS Runtime Table by Unit Size &amp; Connected Load
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mt-1">
            Rough estimates from each unit&apos;s internal battery size, assuming typical inverter losses. Actual runtime varies by model and battery age.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="min-w-full text-xs sm:text-sm text-left divide-y divide-slate-200">
            <thead className="bg-slate-50 text-slate-700 font-bold">
              <tr>
                <th className="py-3 px-4">UPS Capacity</th>
                <th className="py-3 px-4">Max Watts</th>
                <th className="py-3 px-4">Internal Battery</th>
                <th className="py-3 px-4">WiFi Router (20W)</th>
                <th className="py-3 px-4">CPAP (45W)</th>
                <th className="py-3 px-4">Office PC (100W)</th>
                <th className="py-3 px-4">Gaming PC (350W)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {UPS_RUNTIME_DATA.map((row) => (
                <tr key={row.ratingVa} className="hover:bg-slate-50/70 transition">
                  <td className="py-2.5 px-4 font-bold text-slate-900 font-mono">{row.ratingVa}</td>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-700">{row.ratingWatts}</td>
                  <td className="py-2.5 px-4 text-xs text-slate-600 font-mono">{row.internalBattery}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-800 font-medium">{row.router20w}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-800 font-medium">{row.cpap45w}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-800 font-medium">{row.workstation100w}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-800 font-medium">{row.gamingPc350w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Volt-Amps vs Watts Section */}
      <section className="bg-white rounded-lg border border-slate-200 p-6 md:p-8 shadow-sm space-y-3">
        <h2 className="text-lg md:text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span>VA vs. Watts in UPS Sizing</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          UPS units list capacity in volt-amps (VA) and watts. Computer power supplies with power factor correction run near 0.95 to 0.99, while some budget units are rated at about 0.6, so a 1,000 VA unit may deliver only 600 W.
        </p>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Keep your total load under both the watt rating and the VA rating.
        </p>
      </section>


      <FaqSection
        faqs={[
          {
            question: "How many hours will a 100Ah battery run an uninterruptible power supply (UPS)?",
            answer:
              "A 12V 100Ah LiFePO4 battery (1,200 Wh) at 85% DoD and 90% inverter efficiency gives 918 usable Wh, or about 9.1 hours at 100W. A lead-acid battery of the same size at 50% DoD and 85% efficiency gives 510 Wh, or about 5.1 hours.",
          },
          {
            question: "What size inverter do I need for my UPS backup?",
            answer:
              "A practical margin is 25% above your continuous load, so a 400W load calls for at least a 500W continuous-rated inverter. NEC applies a similar 125% factor to continuous circuit loads, but UPS sizing also depends on the manufacturer's continuous rating, VA rating, and startup surges.",
          },
          {
            question: "Why does my lead-acid UPS battery die faster than the calculator says?",
            answer:
              "Peukert's effect: lead-acid batteries lose effective capacity at high discharge rates, so a heavy load that drains the battery in under 2 hours can run noticeably shorter than the calculation. Age and cold also reduce capacity.",
          },
          {
            question: "Can I replace standard UPS lead-acid batteries with LiFePO4 batteries?",
            answer:
              "Sometimes. The UPS charger must be compatible with LiFePO4 (typically around 13.8V float for a 12V battery), and the battery's BMS must support the maximum discharge current. Check the UPS and battery manufacturers' documentation first.",
          },
        ]}
      />

      <RelatedCalculators
        calculators={[
          {
            title: "Inverter Size Calculator",
            description: "Calculate continuous wattage and motor startup surge capacity for pure sine wave inverters.",
            href: "/inverter-size-calculator",
            category: "Inverter Sizing",
          },
          {
            title: "Battery Capacity & Sizing Calculator",
            description: "Calculate battery capacity in Wh and Ah, evaluate usable energy across chemistries, and size battery banks for loads.",
            href: "/battery-capacity-calculator",
            category: "Battery Storage",
          },
          {
            title: "How Many Amp Hours Do I Need for a Battery Bank?",
            description: "Calculate required battery bank capacity from daily load watt-hours, system voltage, autonomy, and chemistry depth of discharge.",
            href: "/how-many-amp-hours-do-i-need",
            category: "Sizing Guide",
          },
          {
            title: "How Long Will a 100Ah Battery Last? 12V Appliance Runtime Guide",
            description: "Practical runtime estimates for refrigerators, CPAP machines, TVs, and inverters across LiFePO4 and lead-acid batteries.",
            href: "/how-long-will-a-100ah-battery-last",
            category: "Runtime Guide",
          },
          {
            title: "What Is a Watt-Hour (Wh)? Watts vs. Watt-Hours Explained",
            description: "Understand power vs. energy, convert Watts and Amps to Watt-hours, and calculate battery backup duration.",
            href: "/what-is-a-watt-hour",
            category: "Energy Guide",
          },
          {
            title: "What Does Ah Mean on a Battery? Amp-Hours Explained",
            description: "Understand battery charge capacity, convert Ah to Watt-hours, and learn why chemistry and Peukert discharge rates impact usable runtime.",
            href: "/what-does-ah-mean-on-a-battery",
            category: "Battery Guide",
          },
          {
            title: "Watts to Amps Electrical Calculator",
            description: "Convert electrical power to current for DC, single-phase AC, and 3-phase circuits.",
            href: "/watts-to-amps-calculator",
            category: "Electrical",
          },
          {
            title: "Generator Size Calculator",
            description: "Size portable or standby generators for home backup, RV camping, and motor startup surges.",
            href: "/generator-size-calculator",
            category: "Generator Sizing",
          },
          {
            title: "What Size Generator Do I Need for My House?",
            description: "Compare residential outage backup tiers from 3,500W essential circuits to whole-house standby systems.",
            href: "/what-size-generator-do-i-need-for-my-house",
            category: "Sizing Guide",
          },
          {
            title: "More Electrical & Power Calculators",
            description: "Browse all live power, battery backup, and electrical sizing calculators.",
            href: "/calculators",
            category: "Directory",
          },
        ]}
      />
    </CalculatorShell>
  );
};
