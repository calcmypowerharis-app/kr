/**
 * Watts to Amps Calculator Logic
 * Pure TypeScript - Decoupled from React and DOM
 * CalcMyPower.com
 *
 * Formulas:
 * 1. DC:
 *    I = P / V
 * 2. AC Single-Phase:
 *    I = P / (V × PF)
 * 3. AC Three-Phase (Balanced, Line-to-Line):
 *    I = P / (√3 × V_LL × PF)
 * 4. AC Three-Phase (Balanced, Line-to-Neutral):
 *    I = P / (3 × V_LN × PF)
 */

export interface WattsToAmpsFaqItem {
  question: string;
  answer: string;
}

export const WATTS_TO_AMPS_FAQS: WattsToAmpsFaqItem[] = [
  {
    question: "How do I convert 1,500 watts to amps at 120 volts?",
    answer:
      "Divide watts by volts: 1,500 ÷ 120 = 12.5 amps for a resistive load. If it runs 3 hours or more, size the breaker for 12.5 × 1.25 = 15.6 amps, which means a 20A circuit. For shorter use, a 15A circuit works.",
  },
  {
    question: "Why does 100 watts draw different amps on 12V DC and 120V AC?",
    answer:
      "Current is power divided by voltage. 100 watts is about 0.83 amps at 120V and 8.33 amps at 12V, ten times more. Higher current means more heat in the wire, so low-voltage circuits need thicker cable.",
  },
  {
    question: "What is power factor, and when should I change it?",
    answer:
      "Power factor is real power divided by apparent power on AC circuits. Heaters and incandescent lamps are 1.0. Motors and compressors are often 0.75 to 0.90, so enter the nameplate value when you have it.",
  },
  {
    question: "What does the 125% continuous-load factor mean?",
    answer:
      "NEC Article 100 defines a continuous load as one running 3 hours or more. NEC 210.19(A)(1) and 210.20(A) size standard breakers and conductors for 125% of that current. It is a sizing rule and does not change the amps the load draws.",
  },
  {
    question: "How do you calculate three-phase watts to amps?",
    answer:
      "Divide watts by 1.732 × line-to-line voltage × power factor. A 10,000W load at 480V and PF 0.85 draws about 14.15 amps per line.",
  },
  {
    question: "How do you calculate inverter DC amp draw from AC watts?",
    answer:
      "Divide the AC watts by battery voltage times inverter efficiency. A 1,200W load on a 12V inverter at 90% efficiency draws about 111.1 amps DC. On 24V it draws about 55.6 amps, and on 48V about 27.8 amps. Add idle draw and motor surge.",
  },
];

export type ElectricalSystemType = "dc" | "ac_single" | "ac_three";
export type ThreePhaseVoltageType = "line_to_line" | "line_to_neutral";

export interface WattsToAmpsInputs {
  /** Real power in Watts (W) */
  powerWatts: number;
  /** Operating electrical system */
  currentType: ElectricalSystemType;
  /** Nominal circuit voltage in Volts (V) */
  voltage: number;
  /** Three-phase voltage measurement reference */
  voltageType?: ThreePhaseVoltageType;
  /** Power factor (0.1 to 1.0). Applicable to AC circuits only */
  powerFactor?: number;
}

export interface ValidationError {
  field: "powerWatts" | "voltage" | "powerFactor";
  message: string;
}

export interface WattsToAmpsOutputs {
  /** Primary calculated electrical current in Amperes (A) */
  currentAmps: number;
  /** Formatted current string (e.g., '12.50 A') */
  formattedCurrent: string;
  /** Apparent power in Volt-Amps (VA), relevant for AC when PF < 1.0 */
  apparentPowerVa?: number;
  /** 125% continuous-load reference current in Amps (A) */
  continuousLoadRefAmps: number;
  /** Active electrical system label */
  systemLabel: string;
  /** Formula representation with substituted values */
  formulaExplanation: string;
  /** Non-silent validation errors for invalid input states */
  errors: ValidationError[];
  /** Engineering warnings for high currents or boundary conditions */
  warnings: string[];
  /** Whether the calculation represents valid physical state */
  isValid: boolean;
}

export const COMMON_CIRCUIT_VOLTAGES = [
  { value: 12, label: "12V (DC Battery / RV)" },
  { value: 24, label: "24V (DC Solar / Marine)" },
  { value: 48, label: "48V (DC Powerwall / Telecom)" },
  { value: 120, label: "120V (Standard US Household Outlet)" },
  { value: 208, label: "208V (US Commercial 3-Phase)" },
  { value: 240, label: "240V (US Heavy Appliance / EV Charger)" },
  { value: 277, label: "277V (US Commercial Lighting)" },
  { value: 480, label: "480V (US Industrial 3-Phase)" },
];

export interface PresetAppliance {
  label: string;
  watts: number;
  voltage: number;
  system: ElectricalSystemType;
  pf: number;
}

export const WATTS_TO_AMPS_PRESETS: PresetAppliance[] = [
  { label: "Space Heater (1,500W @ 120V)", watts: 1500, voltage: 120, system: "ac_single", pf: 1.0 },
  { label: "Microwave (1,200W @ 120V)", watts: 1200, voltage: 120, system: "ac_single", pf: 1.0 },
  { label: "Clothes Dryer (5,000W @ 240V)", watts: 5000, voltage: 240, system: "ac_single", pf: 1.0 },
  { label: "RV Air Conditioner (1,800W)", watts: 1800, voltage: 120, system: "ac_single", pf: 0.85 },
  { label: "Refrigerator Running (180W)", watts: 180, voltage: 120, system: "ac_single", pf: 0.85 },
  { label: "Solar Panel (100W @ 12V DC)", watts: 100, voltage: 12, system: "dc", pf: 1.0 },
];

export interface WattsToAmpsReferenceRow {
  watts: number;
  dc12vAmps: number;
  ac120vAmps: number;
  ac240vAmps: number;
  ac120vContinuousAmps: number;
  ac240vContinuousAmps: number;
}

export const WATTS_TO_AMPS_REFERENCE_WATTS: readonly number[] = [
  37, 60, 100, 120, 300, 500, 750, 1000, 1200, 1500, 1800, 2000, 2400, 3000, 3600, 5000, 7200, 10000,
] as const;

export function buildWattsToAmpsReferenceRow(watts: number): WattsToAmpsReferenceRow {
  const round = (val: number) => Math.round((val + Number.EPSILON) * 100) / 100;
  const dc12v = watts / 12;
  const ac120v = watts / 120;
  const ac240v = watts / 240;
  return {
    watts,
    dc12vAmps: round(dc12v),
    ac120vAmps: round(ac120v),
    ac240vAmps: round(ac240v),
    ac120vContinuousAmps: round(ac120v * 1.25),
    ac240vContinuousAmps: round(ac240v * 1.25),
  };
}

export const WATTS_TO_AMPS_REFERENCE_DATA: WattsToAmpsReferenceRow[] =
  WATTS_TO_AMPS_REFERENCE_WATTS.map(buildWattsToAmpsReferenceRow);

export function calculateWattsToAmps(inputs: WattsToAmpsInputs): WattsToAmpsOutputs {
  const errors: ValidationError[] = [];
  const warnings: string[] = [];

  const rawPower = Number(inputs.powerWatts);
  const rawVoltage = Number(inputs.voltage);
  const currentType = inputs.currentType || "ac_single";
  const voltageType = inputs.voltageType || "line_to_line";

  // Validate Power
  if (isNaN(rawPower) || rawPower < 0) {
    errors.push({
      field: "powerWatts",
      message: "Power cannot be negative or invalid. Enter 0 Watts or higher.",
    });
  }

  // Validate Voltage
  if (isNaN(rawVoltage) || rawVoltage <= 0) {
    errors.push({
      field: "voltage",
      message: "Voltage must be greater than 0 Volts to calculate current.",
    });
  }

  // Validate Power Factor (AC only)
  let pf = 1.0;
  if (currentType !== "dc") {
    const rawPf = inputs.powerFactor !== undefined ? Number(inputs.powerFactor) : 1.0;
    if (isNaN(rawPf) || rawPf <= 0) {
      errors.push({
        field: "powerFactor",
        message: "Power factor must be greater than 0. Enter a value between 0.1 and 1.0.",
      });
      pf = 1.0;
    } else if (rawPf > 1.0) {
      errors.push({
        field: "powerFactor",
        message: "Power factor cannot exceed 1.0 (unity). Enter a value between 0.1 and 1.0.",
      });
      pf = 1.0;
    } else {
      pf = rawPf;
    }
  }

  // Safe fallback values to prevent NaN / Infinity internally
  const power = Math.max(0, isNaN(rawPower) ? 0 : rawPower);
  const voltage = Math.max(0.001, isNaN(rawVoltage) ? 120 : rawVoltage);

  const isValid = errors.length === 0;

  // Calculation when valid
  let calculatedAmps = 0;
  let formulaExplanation = "";
  let apparentPowerVa: number | undefined;

  if (errors.some((e) => e.field === "voltage")) {
    calculatedAmps = 0;
    formulaExplanation = "Voltage must be greater than 0 V.";
  } else if (power === 0) {
    calculatedAmps = 0;
    formulaExplanation = "0 W / V = 0.00 A";
    if (isValid) {
      warnings.push("Load is currently 0 Watts. Enter wattage to compute electrical current.");
    }
  } else {
    switch (currentType) {
      case "dc": {
        calculatedAmps = power / voltage;
        formulaExplanation = `I = ${power}W / ${voltage}V = ${calculatedAmps.toFixed(2)} A`;
        break;
      }
      case "ac_single": {
        calculatedAmps = power / (voltage * pf);
        formulaExplanation = `I = ${power}W / (${voltage}V × ${pf}) = ${calculatedAmps.toFixed(2)} A`;
        if (pf < 1.0) {
          apparentPowerVa = Math.round(power / pf);
        }
        break;
      }
      case "ac_three": {
        if (voltageType === "line_to_line") {
          const denominator = Math.sqrt(3) * voltage * pf;
          calculatedAmps = power / denominator;
          formulaExplanation = `I = ${power}W / (√3 × ${voltage}V × ${pf}) = ${calculatedAmps.toFixed(2)} A (Balanced 3-Phase L-L)`;
        } else {
          const denominator = 3 * voltage * pf;
          calculatedAmps = power / denominator;
          formulaExplanation = `I = ${power}W / (3 × ${voltage}V × ${pf}) = ${calculatedAmps.toFixed(2)} A (Balanced 3-Phase L-N)`;
        }
        if (pf < 1.0) {
          apparentPowerVa = Math.round(power / pf);
        }
        break;
      }
    }
  }

  // 125% Continuous-Duty Planning Reference
  const continuousLoadRefAmps = calculatedAmps * 1.25;

  // High current warning
  if (calculatedAmps > 50) {
    warnings.push(
      `High current detected (${calculatedAmps.toFixed(1)} A). Circuits of this magnitude require dedicated heavy-duty wiring, specialized overcurrent protection, and professional installation.`
    );
  }

  // System label formatting
  let systemLabel = "AC Single-Phase";
  if (currentType === "dc") systemLabel = "Direct Current (DC)";
  if (currentType === "ac_three") {
    systemLabel =
      voltageType === "line_to_line"
        ? "Balanced Three-Phase (Line-to-Line)"
        : "Balanced Three-Phase (Line-to-Neutral)";
  }

  // Rounding precision strictly to 2 decimal places
  const roundedAmps = Math.round((calculatedAmps + Number.EPSILON) * 100) / 100;
  const roundedContinuous = Math.round((continuousLoadRefAmps + Number.EPSILON) * 100) / 100;

  return {
    currentAmps: roundedAmps,
    formattedCurrent: `${roundedAmps.toFixed(2)} A`,
    apparentPowerVa,
    continuousLoadRefAmps: roundedContinuous,
    systemLabel,
    formulaExplanation,
    errors,
    warnings,
    isValid,
  };
}
