import React from "react";
import { AlertTriangle, Wrench } from "lucide-react";

export interface FieldNotePoint {
  title: string;
  text: string;
}

export interface FieldNotesData {
  title?: string;
  badge?: string;
  points: FieldNotePoint[];
}

const FIELD_NOTES_REGISTRY: Record<string, FieldNotesData> = {
  "generator-size-calculator": {
    title: "Common Generator Sizing Mistakes",
    badge: "Generator sizing",
    points: [
      {
        title: "Motor starting surge can be reduced",
        text: "Air conditioners and compressors draw several times their running current at startup (locked rotor amps). Aftermarket soft-start kits are sold to cut that surge. Check the kit manufacturer's published rating and your unit's nameplate before sizing a smaller generator.",
      },
      {
        title: "Do not add every starting surge together",
        text: "Motors rarely start at the same instant. A common sizing method adds the running watts of all active loads plus only the largest single motor's extra starting watts.",
      },
      {
        title: "Never backfeed through a dryer outlet",
        text: "NEC Article 702 (see 702.5) requires transfer equipment that prevents generator power from feeding the utility. Backfeeding without it can energize utility lines and endanger line workers. Use a transfer switch or interlocked inlet installed by a licensed electrician.",
      },
    ],
  },
  "generator-fuel-consumption-calculator": {
    title: "Common Fuel Planning Mistakes",
    badge: "Fuel planning",
    points: [
      {
        title: "Light loads waste fuel",
        text: "Fuel use per kWh rises when a generator runs far below its rating. Diesel engines run lightly loaded for long periods can also wet stack. Check the engine manual for its minimum recommended load.",
      },
      {
        title: "Propane output is lower",
        text: "Propane holds less energy per gallon than gasoline, and dual-fuel generators list a lower rated output on propane. Use the propane wattage printed on the nameplate or in the manual, not the gasoline figure.",
      },
      {
        title: "Stored gasoline goes stale",
        text: "Gasoline blended with ethanol can degrade within a few months and gum small carburetor jets. Engine manuals typically recommend fuel stabilizer or draining the carburetor before long storage.",
      },
    ],
  },
  "ups-battery-backup-calculator": {
    title: "Common Backup Runtime Mistakes",
    badge: "Backup runtime",
    points: [
      {
        title: "Inverters use power at idle",
        text: "Most inverters draw some power with no load connected, often tens of watts. On a 20W load such as a router, that idle draw can exceed the load itself. Find the no-load figure on the inverter's spec sheet.",
      },
      {
        title: "Some power supplies need a pure sine wave",
        text: "Computers and servers with active power factor correction (PFC) can shut down or misbehave on a simulated sine wave UPS. Check both the power supply manual and the UPS manual for compatibility.",
      },
      {
        title: "Lead-acid UPS batteries wear out",
        text: "Sealed lead-acid batteries in UPS units commonly need replacement every 3 to 5 years, and heat shortens that. Lead-acid manufacturers' datasheets show service life dropping as temperature rises above 77°F.",
      },
    ],
  },
  "battery-capacity-calculator": {
    title: "Common Battery Sizing Mistakes",
    badge: "Battery sizing",
    points: [
      {
        title: "High discharge rates reduce lead-acid capacity",
        text: "Lead-acid capacity is rated at a slow discharge rate, often 20 hours. Faster discharge delivers less, which Peukert's law estimates. Check the manufacturer's discharge tables. Lithium iron phosphate cells lose far less capacity at high rates.",
      },
      {
        title: "Usable depth of discharge varies by chemistry",
        text: "Lead-acid batteries are commonly limited to about 50% depth of discharge to protect cycle life. Many LiFePO4 manufacturers rate 80% to 100%. Use the limit in your battery's datasheet.",
      },
      {
        title: "Match batteries before wiring in series",
        text: "Series strings charge unevenly when batteries differ in age, model, or state of charge. Use identical batteries, bring them to the same charge before connecting, and follow the manufacturer's series and parallel limits.",
      },
    ],
  },
  "inverter-size-calculator": {
    title: "Common Inverter Sizing Mistakes",
    badge: "Inverter sizing",
    points: [
      {
        title: "DC current is high at 12V",
        text: "A 2,000W inverter at 90% efficiency draws about 185A from a 12V bank (2,000 W ÷ 12 V ÷ 0.9). Undersized cables drop voltage and can trigger low-voltage shutdown. Use the cable gauge in the inverter manual.",
      },
      {
        title: "Surge ratings are short",
        text: "A peak surge rating applies only for a brief period, and the duration varies by model. A motor that takes longer to start can trip overload protection. Check the surge duration on the datasheet.",
      },
      {
        title: "Fuse the battery positive close to the battery",
        text: "ABYC E-11 calls for the main DC fuse within 7 inches of the battery positive terminal, and inverter manuals set similar limits. Use a Class T or equivalent high-interrupt fuse rated for the bank.",
      },
    ],
  },
  "solar-system-size-calculator": {
    title: "Common Solar Sizing Mistakes",
    badge: "Solar sizing",
    points: [
      {
        title: "Peak sun hours are not daylight hours",
        text: "One peak sun hour equals 1 kWh/m² of sunlight, or one hour at 1,000 W/m². Most US locations average roughly 3 to 6 peak sun hours per day (NREL). Size the array with that figure, not hours of daylight.",
      },
      {
        title: "Nameplate watts are not harvested watts",
        text: "Panel ratings are measured at Standard Test Conditions (25°C cell temperature). Heat, soiling, wiring, and inverter losses reduce output. NREL's PVWatts uses a default of 14% total system losses.",
      },
      {
        title: "Net metering rules differ by utility",
        text: "California's NEM 3.0 credits exported power at avoided-cost rates well below retail, which favors self-consumption and storage. Other states and utilities differ, so read your utility's current tariff.",
      },
    ],
  },
  "solar-battery-calculator": {
    title: "Common Battery Bank Mistakes",
    badge: "Solar battery bank",
    points: [
      {
        title: "Do not charge LiFePO4 below freezing",
        text: "Most lithium iron phosphate manufacturers specify no charging below 32°F (0°C) because it can plate lithium and damage cells. Choose a battery with low-temperature charge cutoff or built-in heating.",
      },
      {
        title: "Plan for cloudy days",
        text: "A bank sized for one day of use can run out during a multi-day storm. Off-grid designs commonly allow 2 to 3 days of autonomy, or add a generator for backup charging.",
      },
      {
        title: "Inverter efficiency reduces usable storage",
        text: "Stored DC energy loses some power in conversion to AC. Inverter datasheets typically list efficiency in the 85% to 95% range, so divide your AC load by that figure when sizing the bank.",
      },
    ],
  },
  "solar-charge-controller-calculator": {
    title: "Common Charge Controller Mistakes",
    badge: "Charge controllers",
    points: [
      {
        title: "Cold weather raises panel voltage",
        text: "Open-circuit voltage (Voc) rises as temperature falls. A 95V string can exceed 105V near 0°F. NEC 690.7 requires correcting Voc for the lowest expected temperature, using the datasheet coefficient or Table 690.7(A).",
      },
      {
        title: "PWM controllers waste high-voltage panel output",
        text: "A PWM controller pulls the panel down to battery voltage. A 36V-class panel on a 12V battery can lose more than half its rated power. An MPPT controller avoids most of that loss.",
      },
      {
        title: "Controller amps limit charging power",
        text: "Charging power equals controller amps times battery voltage. A 40A controller on a 12V bank delivers about 480W at nominal voltage, or roughly 575W at 14.4V charging, regardless of array size.",
      },
    ],
  },
  "solar-panel-tilt-calculator": {
    title: "Common Panel Tilt Mistakes",
    badge: "Tilt and orientation",
    points: [
      {
        title: "Winter output needs a steeper tilt",
        text: "Shallow tilts lose the most in winter, when the sun is low. A common rule for winter-weighted tilt is latitude plus 15 degrees. NREL's PVWatts can compare fixed tilt angles for your location.",
      },
      {
        title: "West-facing arrays shift output later",
        text: "True south usually maximizes annual kWh in the US. Southwest or west orientation gives up some annual output but produces more in the late afternoon, which can match time-of-use peak rates.",
      },
      {
        title: "Shallow tilt holds snow longer",
        text: "Low-tilt panels shed snow slowly. Steeper angles help, but check the module manual for its rated snow and wind load before choosing a mounting angle.",
      },
    ],
  },
  "voltage-drop-calculator": {
    title: "Common Voltage Drop Mistakes",
    badge: "Wire sizing",
    points: [
      {
        title: "The 3% figure is a recommendation",
        text: "NEC 210.19(A) Informational Note No. 4 suggests a maximum 3% drop on branch circuits and 5% for feeder plus branch. Informational notes are not mandatory, but heavy drop still causes dim lights and motor and inverter problems.",
      },
      {
        title: "Low voltage loses far more",
        text: "For the same watts, a 12V circuit carries 10 times the current of a 120V circuit, so the same wire loses 100 times the percentage. A 15A load on 20 ft of 12 AWG copper at 12V drops roughly 8% to 10%.",
      },
      {
        title: "Use round-trip length",
        text: "The current travels out and back, so the conductor length in the voltage drop formula is twice the one-way distance for DC and single-phase circuits.",
      },
    ],
  },
  "watts-to-amps-calculator": {
    title: "Common Circuit Amperage Mistakes",
    badge: "Circuit amperage",
    points: [
      {
        title: "Continuous loads need 125% (NEC 210.20)",
        text: "A load that runs 3 hours or more is continuous. NEC 210.20(A) requires the breaker to carry 125% of it, which means a 20A breaker supports 16A continuous. Space heaters and EV chargers are common examples.",
      },
      {
        title: "Motors draw more than watts suggest",
        text: "Motors and compressors have power factors below 1.0, often 0.7 to 0.9. Current equals volt-amperes divided by volts, so using real watts alone understates the amps.",
      },
      {
        title: "Startup current is brief but large",
        text: "Motor starting current can be several times running current. Standard thermal-magnetic breakers tolerate that brief inrush, but a stalled or overloaded motor will trip them.",
      },
    ],
  },
  "amps-to-watts-calculator": {
    title: "Common Breaker Capacity Mistakes",
    badge: "Breaker capacity",
    points: [
      {
        title: "A 15A circuit holds 1,440W continuous",
        text: "15A at 120V is 1,800W, but the NEC 210.20(A) continuous-load limit is 80% of that, or 1,440W. Two 1,500W space heaters on one 15A circuit exceed even the 1,800W rating.",
      },
      {
        title: "A 20A circuit holds 1,920W continuous",
        text: "A 20A, 120V circuit has a 2,400W rating and a 1,920W continuous limit. NEC 210.19 requires at least 12 AWG copper conductors for a 20A branch circuit.",
      },
      {
        title: "Outlets on one circuit share the breaker",
        text: "Every receptacle on a branch circuit draws from the same breaker. Add up all devices running at once, not each outlet separately.",
      },
    ],
  },
  "three-phase-power-calculator": {
    title: "Common Three-Phase Mistakes",
    badge: "Three-phase power",
    points: [
      {
        title: "Do not forget the square root of 3",
        text: "With line-to-line voltage, P = √3 × V × I × PF, and √3 is about 1.732. Leaving it out understates power by about 42%.",
      },
      {
        title: "Wye and delta supply different voltages",
        text: "Wye systems such as 208Y/120V and 480Y/277V provide a grounded neutral for line-to-neutral loads. Delta systems have no neutral, except high-leg delta, where NEC 110.15 requires marking the 208V leg.",
      },
      {
        title: "Unbalanced phases stress equipment",
        text: "Uneven single-phase loading drives neutral current and voltage imbalance. NEMA MG 1 calls for derating three-phase induction motors when voltage unbalance is significant.",
      },
    ],
  },
  "electricity-use-calculator": {
    title: "Common Energy Estimate Mistakes",
    badge: "Energy use",
    points: [
      {
        title: "Standby power adds up",
        text: "TVs, set-top boxes, and chargers draw power even when off. DOE and Lawrence Berkeley National Laboratory estimate standby use at roughly 5% to 10% of residential electricity. Include always-on devices in your list.",
      },
      {
        title: "Cycling appliances do not run all day",
        text: "Refrigerator compressors cycle on and off, so nameplate watts times 24 hours overstates use. Use the annual kWh figure on the EnergyGuide label, or measure with a plug-in meter.",
      },
      {
        title: "Resistance heat costs more than a heat pump",
        text: "Electric resistance heat delivers 1 unit of heat per unit of electricity (COP 1.0). DOE says heat pumps can cut electricity used for heating by about 50% compared to resistance heating.",
      },
    ],
  },
  "electricity-cost-calculator": {
    title: "Common Utility Rate Mistakes",
    badge: "Utility rates",
    points: [
      {
        title: "Time-of-use peak rates can be much higher",
        text: "Under time-of-use plans, on-peak rates are often well above off-peak rates, in some utilities by 2 times or more. Check your tariff for peak hours and shift flexible loads outside them.",
      },
      {
        title: "Tiered rates raise your marginal cost",
        text: "Under tiered plans, usage above the baseline allowance is billed at a higher rate. Use your tier's rate for added loads, not your average rate per kWh.",
      },
      {
        title: "Fixed charges do not change with usage",
        text: "Many bills include a fixed monthly customer charge, often $10 to $30, plus taxes and fees. Those amounts stay the same when you cut kWh, so they are not part of the savings.",
      },
    ],
  },
};

export function FieldNotesCallout({
  calculatorSlug,
}: {
  calculatorSlug?: string;
}) {
  if (!calculatorSlug) return null;
  const data = FIELD_NOTES_REGISTRY[calculatorSlug];
  if (!data || data.points.length === 0) return null;

  return (
    <div className="bg-slate-50/90 rounded-2xl border border-slate-200/90 p-6 md:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <Wrench className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              {data.title || "Common sizing mistakes"}
            </h3>
            <p className="text-xs text-slate-500">
              Frequent errors to check before you buy equipment, with the rule or source behind each.
            </p>
          </div>
        </div>
        {data.badge && (
          <span className="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md self-start sm:self-auto font-mono">
            {data.badge}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.points.map((pt, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-2 flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <h4 className="text-xs font-bold text-slate-900 leading-snug">
                  {pt.title}
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {pt.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
