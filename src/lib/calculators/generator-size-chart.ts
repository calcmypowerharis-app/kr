import {
  DEFAULT_APPLIANCES,
  SelectedAppliance,
  calculateGeneratorSize,
} from "./generator-size";

export interface HouseChartSpec {
  id: string;
  label: string;
  minWatts: number;
  maxWatts: number;
  unitLabel: string;
  exceptionReason?: string;
  items: { id: string; quantity: number }[];
}

export interface HouseChartRow {
  id: string;
  label: string;
  runningWatts: number;
  startingWatts: number;
  planningWatts: number;
  minWatts: number;
  maxWatts: number;
  exceptionReason?: string;
  suggestedClass: string;
}

export function formatClassRange(
  minWatts: number,
  maxWatts: number,
  unitLabel: string
): string {
  return `${minWatts.toLocaleString("en-US")} to ${maxWatts.toLocaleString("en-US")} W ${unitLabel}`;
}

export const HOUSE_CHART_SPECS: HouseChartSpec[] = [
  {
    id: "minimal_essentials",
    label: "Minimal essentials (fridge, LED lights, Wi-Fi, phone)",
    minWatts: 1700,
    maxWatts: 2500,
    unitLabel: "inverter portable",
    items: [
      { id: "refrigerator_freezer_modern", quantity: 1 },
      { id: "led_lighting_room", quantity: 4 },
      { id: "wifi_router_modem", quantity: 1 },
      { id: "smart_phone_charger", quantity: 1 },
    ],
  },
  {
    id: "essentials_well_pump",
    label: "Essentials plus furnace blower and 1/2 HP well pump",
    minWatts: 4500,
    maxWatts: 6500,
    unitLabel: "dual-voltage portable",
    items: [
      { id: "refrigerator_freezer_modern", quantity: 1 },
      { id: "furnace_blower_half_hp", quantity: 1 },
      { id: "well_pump_half_hp", quantity: 1 },
      { id: "led_lighting_room", quantity: 4 },
      { id: "wifi_router_modem", quantity: 1 },
      { id: "smart_phone_charger", quantity: 1 },
    ],
  },
  {
    id: "essentials_window_ac",
    label: "Minimal essentials plus 12,000 BTU window AC",
    minWatts: 3800,
    maxWatts: 5500,
    unitLabel: "portable",
    items: [
      { id: "refrigerator_freezer_modern", quantity: 1 },
      { id: "window_ac_12k", quantity: 1 },
      { id: "led_lighting_room", quantity: 4 },
      { id: "wifi_router_modem", quantity: 1 },
      { id: "smart_phone_charger", quantity: 1 },
    ],
  },
  {
    id: "central_ac_managed",
    label: "3-ton central AC with load management",
    minWatts: 13500,
    maxWatts: 16000,
    unitLabel: "standby",
    items: [
      { id: "refrigerator_freezer_modern", quantity: 1 },
      { id: "furnace_blower_half_hp", quantity: 1 },
      { id: "central_ac_3ton", quantity: 1 },
      { id: "led_lighting_room", quantity: 4 },
      { id: "wifi_router_modem", quantity: 1 },
    ],
  },
  {
    id: "whole_house_managed",
    label: "Whole house with load management (water heater shed during AC)",
    minWatts: 18000,
    maxWatts: 22000,
    unitLabel: "standby",
    items: [
      { id: "refrigerator_freezer_modern", quantity: 1 },
      { id: "furnace_blower_half_hp", quantity: 1 },
      { id: "central_ac_4ton", quantity: 1 },
      { id: "well_pump_half_hp", quantity: 1 },
      { id: "microwave_oven", quantity: 1 },
      { id: "led_lighting_room", quantity: 6 },
      { id: "wifi_router_modem", quantity: 1 },
    ],
  },
];

export function buildAppliancesFromSpec(
  items: { id: string; quantity: number }[]
): SelectedAppliance[] {
  return items.map((entry) => {
    const def = DEFAULT_APPLIANCES.find((a) => a.id === entry.id);
    if (!def) {
      throw new Error(`Unknown appliance id in preset spec: ${entry.id}`);
    }
    return {
      id: def.id,
      name: def.name,
      category: def.category,
      quantity: entry.quantity,
      runningWatts: def.defaultRunningWatts,
      startingWatts: def.defaultStartingWatts,
      isCustom: false,
    };
  });
}

export const HOUSE_GENERATOR_SIZE_CHART: HouseChartRow[] = HOUSE_CHART_SPECS.map(
  (spec) => {
    const output = calculateGeneratorSize({
      appliances: buildAppliancesFromSpec(spec.items),
      powerFactor: 1.0,
    });
    return {
      id: spec.id,
      label: spec.label,
      runningWatts: output.totalRunningWatts,
      startingWatts: output.peakStartingDemand,
      planningWatts: output.planningCapacityWatts,
      minWatts: spec.minWatts,
      maxWatts: spec.maxWatts,
      exceptionReason: spec.exceptionReason,
      suggestedClass: formatClassRange(spec.minWatts, spec.maxWatts, spec.unitLabel),
    };
  }
);

const rowById = (id: string): HouseChartRow => {
  const found = HOUSE_GENERATOR_SIZE_CHART.find((r) => r.id === id);
  if (!found) throw new Error(`Missing house chart row: ${id}`);
  return found;
};

const fmtRange = (r: HouseChartRow) =>
  `${r.minWatts.toLocaleString("en-US")} to ${r.maxWatts.toLocaleString("en-US")} W`;

const fmtKwRange = (r: HouseChartRow) =>
  `${Math.round(r.minWatts / 1000)} to ${Math.round(r.maxWatts / 1000)} kW`;

export const HOUSE_QUICK_ANSWER_SUMMARY = (() => {
  const minimal = rowById("minimal_essentials");
  const wellPump = rowById("essentials_well_pump");
  const wholeHouse = rowById("whole_house_managed");
  return {
    minimalRange: fmtRange(minimal),
    wellPumpRange: fmtRange(wellPump),
    wholeHouseRange: fmtRange(wholeHouse),
    wholeHouseKwRange: fmtKwRange(wholeHouse),
    text: `Minimal essentials (fridge, LED lights, Wi-Fi, and phone) fit on a ${fmtRange(minimal)} inverter unit, while adding a furnace blower and 240V well pump calls for ${fmtRange(wellPump)}. Load-managed whole-house standby systems typically need ${fmtRange(wholeHouse)} (${fmtKwRange(wholeHouse)}).`,
  };
})();

export const HOUSE_FAQ_DATA = (() => {
  const minimal = rowById("minimal_essentials");
  const wellPump = rowById("essentials_well_pump");
  const wholeHouse = rowById("whole_house_managed");
  return [
    {
      question: "How do I know what size generator to buy?",
      answer: `List the appliances you must run at once, add their running watts, add only the single largest motor starting surge, and multiply by 1.25. Most homes need ${fmtRange(minimal)} for minimal essentials, ${fmtRange(wellPump)} with a furnace and well pump, or ${fmtKwRange(wholeHouse)} for load-managed whole-house standby.`,
    },
    {
      question: "Is a 5,000-watt generator enough for a house?",
      answer:
        "Yes, for essential circuits such as refrigeration, a gas furnace fan, a sump pump, and lighting. It cannot also run a central air conditioner, electric water heater, or electric clothes dryer.",
    },
    {
      question: "How many watts does a house need during a power outage?",
      answer: `It depends on which circuits you connect. Minimal essentials need ${fmtRange(minimal)}, partial backup with a furnace blower and well pump needs ${fmtRange(wellPump)}, and load-managed whole-home backup with central HVAC needs ${fmtRange(wholeHouse)} (${fmtKwRange(wholeHouse)}).`,
    },
    {
      question: "What size generator do I need for a 2,000 sq ft house?",
      answer: `Square footage does not set the load. A gas-heated 2,000 sq ft home often needs ${fmtRange(wellPump)} for essentials with a furnace blower, while an all-electric one needs ${fmtRange(wholeHouse)} (${fmtKwRange(wholeHouse)}) for load-managed whole-home backup.`,
    },
    {
      question: "What is the difference between running watts and starting watts?",
      answer:
        "Running watts are the continuous power during normal operation. Starting watts are the 1 to 3 second surge, often two to three times running power, that a motor needs to start from a stop.",
    },
  ];
})();

export interface RvWorkedExample {
  id: string;
  label: string;
  runningWatts: number;
  startingWatts: number;
  planningWatts: number;
}

export const RV_WORKED_EXAMPLE_SPECS: {
  id: string;
  label: string;
  items: { id: string; quantity: number }[];
}[] = [
  {
    id: "rv_30a_ac_basics",
    label: "One 13,500 BTU rooftop AC + 45A converter + absorption fridge",
    items: [
      { id: "rv_rooftop_ac_135k", quantity: 1 },
      { id: "rv_converter_charger", quantity: 1 },
      { id: "rv_absorption_refrigerator", quantity: 1 },
    ],
  },
  {
    id: "rv_30a_with_microwave",
    label: "13,500 BTU AC + 45A converter + absorption fridge + microwave",
    items: [
      { id: "rv_rooftop_ac_135k", quantity: 1 },
      { id: "rv_converter_charger", quantity: 1 },
      { id: "rv_absorption_refrigerator", quantity: 1 },
      { id: "microwave_oven", quantity: 1 },
    ],
  },
  {
    id: "rv_50a_dual_ac",
    label: "50A rig with two rooftop ACs (15,000 BTU + 13,500 BTU) + converter + fridge",
    items: [
      { id: "rv_rooftop_ac_15k", quantity: 1 },
      { id: "rv_rooftop_ac_135k", quantity: 1 },
      { id: "rv_converter_charger", quantity: 1 },
      { id: "rv_absorption_refrigerator", quantity: 1 },
    ],
  },
];

export const RV_GENERATOR_WORKED_EXAMPLES: RvWorkedExample[] =
  RV_WORKED_EXAMPLE_SPECS.map((spec) => {
    const output = calculateGeneratorSize({
      appliances: buildAppliancesFromSpec(spec.items),
      powerFactor: 1.0,
    });
    return {
      id: spec.id,
      label: spec.label,
      runningWatts: output.totalRunningWatts,
      startingWatts: output.peakStartingDemand,
      planningWatts: output.planningCapacityWatts,
    };
  });
