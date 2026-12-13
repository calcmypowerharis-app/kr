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
    id: "essentials_only",
    label: "Essentials only (fridge, LED lights, Wi-Fi, phone)",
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
    label: "Essentials plus 1/2 HP well pump",
    minWatts: 3500,
    maxWatts: 5000,
    unitLabel: "dual-voltage portable",
    items: [
      { id: "refrigerator_freezer_modern", quantity: 1 },
      { id: "well_pump_half_hp", quantity: 1 },
      { id: "led_lighting_room", quantity: 4 },
      { id: "wifi_router_modem", quantity: 1 },
      { id: "smart_phone_charger", quantity: 1 },
    ],
  },
  {
    id: "essentials_window_ac",
    label: "Essentials plus 12,000 BTU window AC",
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
    label: "Whole house with load management",
    minWatts: 24000,
    maxWatts: 28000,
    unitLabel: "standby",
    items: [
      { id: "refrigerator_freezer_modern", quantity: 1 },
      { id: "furnace_blower_half_hp", quantity: 1 },
      { id: "central_ac_4ton", quantity: 1 },
      { id: "water_heater_electric", quantity: 1 },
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
