import {
  AffiliateCluster,
  AMAZON_ASSOCIATE_TAG,
  getAffiliateTagForCluster,
} from "@/config/affiliate";

/**
 * Review gate flag. Keep false until owner and auditor approve
 * PRODUCT_PICKS_REVIEW.md.
 */
export const PRODUCT_PICKS_ENABLED = false;

/** Branded numeric types so Watts (W) and Watt-Hours (Wh) cannot be mixed. */
export type Watts = number & { readonly __unitBrand: "Watts" };
export type WattHours = number & { readonly __unitBrand: "WattHours" };

export function asWatts(value: number): Watts {
  return value as Watts;
}

export function asWattHours(value: number): WattHours {
  return value as WattHours;
}

export type ProductCategory =
  | "generator"
  | "power_station"
  | "lifepo4_battery"
  | "mppt_controller";

export interface ProductPick {
  id: string;
  category: ProductCategory;
  sizeClass: string;
  asin: string;
  verifiedTitle: string;
  brand: string;
  model: string;
  ratedRunningWatts?: Watts;
  surgeWatts?: Watts;
  has240V?: boolean;
  continuousAcWatts?: Watts;
  capacityWh?: WattHours;
  capacityAh?: number;
  bankVoltage?: number;
  ratedAmps?: number;
  supportedBatteryVoltages?: number[];
  maxPvVoc?: number;
  outputVoltage: string;
  fuelOrChemistry: string;
  specSummary: string;
  specSourceUrl: string;
  specCheckedDate: string;
}

export type ProductMatchRequirement =
  | {
      kind: "generator";
      planningWatts: Watts;
      needs240V: boolean;
    }
  | {
      kind: "battery";
      requiredAh: number;
      bankVoltage: number;
    }
  | {
      kind: "mppt";
      requiredAmps: number;
      batteryVoltage: number;
      coldVocVolts?: number;
      controllerType?: "mppt" | "pwm";
    }
  | {
      kind: "ups";
      loadWatts: Watts;
    };

export const PRODUCT_PICKS: ProductPick[] = [
  {
    id: "gen-champion-200951",
    category: "generator",
    sizeClass: "2,000 to 2,500 W",
    asin: "B08L47G374",
    verifiedTitle:
      "Champion Power Equipment 2500-Watt Ultralight Portable Inverter Generator with Quiet Technology",
    brand: "Champion Power Equipment",
    model: "200951 2500W Ultralight Inverter",
    ratedRunningWatts: asWatts(1850),
    surgeWatts: asWatts(2500),
    has240V: false,
    outputVoltage: "120V AC",
    fuelOrChemistry: "Gasoline",
    specSummary: "1,850W running / 2,500W starting, 120V AC, Gasoline",
    specSourceUrl:
      "https://www.championpowerequipment.com/wp-content/uploads/2020/11/200951-om-english.pdf",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "gen-westinghouse-igen5000dfc",
    category: "generator",
    sizeClass: "3,500 to 4,500 W",
    asin: "B099KSY4XG",
    verifiedTitle:
      "Westinghouse 5000 Peak Watt Super Quiet Dual Fuel Portable Inverter Generator, Remote Electric Start, Gas & Propane Powered, RV Ready, CO Sensor, Parallel Capable",
    brand: "Westinghouse",
    model: "iGen5000DFc Dual Fuel Inverter",
    ratedRunningWatts: asWatts(3900),
    surgeWatts: asWatts(5000),
    has240V: false,
    outputVoltage: "120V AC (TT-30R)",
    fuelOrChemistry: "Dual Fuel (Gasoline / Propane)",
    specSummary: "3,900W rated / 5,000W peak (gas), 120V TT-30R, Dual Fuel",
    specSourceUrl:
      "https://westinghouse.com/products/igen5000dfc-inverter-generator-dual-fuel-with-co-sensor",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "gen-champion-100519",
    category: "generator",
    sizeClass: "5,000 to 7,500 W",
    asin: "B0BD418LZ3",
    verifiedTitle:
      "Champion Power Equipment 100519 6250-Watt Open Frame Inverter with Quiet Technology & Champion Weather-Resistant Storage Cover for 4800-11,500-Watt Portable Generators",
    brand: "Champion Power Equipment",
    model: "100519 6250W Open Frame Inverter (with Storage Cover)",
    ratedRunningWatts: asWatts(5000),
    surgeWatts: asWatts(6250),
    has240V: true,
    outputVoltage: "120V/240V AC (L14-30R)",
    fuelOrChemistry: "Gasoline",
    specSummary: "5,000W running / 6,250W starting, 120V/240V L14-30R, Gasoline",
    specSourceUrl:
      "https://www.championpowerequipment.com/wp-content/uploads/2018/08/100519-om-english.pdf",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "gen-westinghouse-wgen7500c",
    category: "generator",
    sizeClass: "5,000 to 7,500 W",
    asin: "B0HMDCM7QC",
    verifiedTitle: "Westinghouse WGen7500c 9500 Peak Watt Portable Generators.",
    brand: "Westinghouse",
    model: "WGen7500c Portable Generator",
    ratedRunningWatts: asWatts(7500),
    surgeWatts: asWatts(9500),
    has240V: true,
    outputVoltage: "120V/240V AC (L14-30R)",
    fuelOrChemistry: "Gasoline",
    specSummary: "7,500W running / 9,500W peak, 120V/240V L14-30R, Gasoline",
    specSourceUrl:
      "https://westinghouse.com/products/wgen7500c-generator-with-co-sensor",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "gen-westinghouse-wgen9500df",
    category: "generator",
    sizeClass: "9,000 W and up",
    asin: "B07Q1DLKBG",
    verifiedTitle:
      "Westinghouse 12500 Watt Dual Fuel Home Backup Portable Generator, Remote Electric Start, Transfer Switch Ready, Gas and Propane Powered",
    brand: "Westinghouse",
    model: "WGen9500DF Dual Fuel Portable",
    ratedRunningWatts: asWatts(9500),
    surgeWatts: asWatts(12500),
    has240V: true,
    outputVoltage: "120V/240V AC (L14-30R & 14-50R)",
    fuelOrChemistry: "Dual Fuel (Gasoline / Propane)",
    specSummary: "9,500W running / 12,500W peak, 120V/240V L14-30R & 14-50R, Dual Fuel",
    specSourceUrl:
      "https://westinghouse.com/products/wgen9500df-generator-dual-fuel",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "ps-jackery-1000-v2",
    category: "power_station",
    sizeClass: "1,000 to 2,000 Wh",
    asin: "B0D7PPG25F",
    verifiedTitle:
      "Jackery Explorer 1000 v2 Portable Power Station, 1024Wh LiFePO4 Battery",
    brand: "Jackery",
    model: "Explorer 1000 v2",
    continuousAcWatts: asWatts(1500),
    capacityWh: asWattHours(1024),
    outputVoltage: "120V AC / 12V DC",
    fuelOrChemistry: "LiFePO4",
    specSummary: "1,500W AC output, 1,024 Wh, LiFePO4",
    specSourceUrl:
      "https://www.jackery.com/products/jackery-explorer-1000-v2",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "bat-litime-12v-100ah",
    category: "lifepo4_battery",
    sizeClass: "100 Ah",
    asin: "B084DB36KW",
    verifiedTitle:
      "LiTime 12V 100Ah Group 31 LiFePO4 Deep Cycle Battery for RV Marine Solar",
    brand: "LiTime",
    model: "12V 100Ah Group 31 LiFePO4 (100A BMS)",
    capacityWh: asWattHours(1280),
    capacityAh: 100,
    bankVoltage: 12,
    outputVoltage: "12.8V DC",
    fuelOrChemistry: "LiFePO4",
    specSummary: "12.8V 100Ah (1,280 Wh), 100A BMS, Group 31 LiFePO4",
    specSourceUrl:
      "https://www.litime.com/products/litime-12v-100ah-lithium-lifepo4-battery",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "bat-litime-12v-200ah",
    category: "lifepo4_battery",
    sizeClass: "200 Ah",
    asin: "B0DG2RHMC4",
    verifiedTitle:
      "Litime 12V 200Ah Mini Lithium LiFePO4 Bluetooth Battery for RV Solar Marine",
    brand: "LiTime",
    model: "12V 200Ah Xtra Mini Bluetooth LiFePO4 (200A BMS)",
    capacityWh: asWattHours(2560),
    capacityAh: 200,
    bankVoltage: 12,
    outputVoltage: "12.8V DC",
    fuelOrChemistry: "LiFePO4",
    specSummary: "12.8V 200Ah (2,560 Wh), 200A BMS, Bluetooth LiFePO4",
    specSourceUrl:
      "https://www.litime.com/products/12v-200ah-xtra-mini-rv-lithium-battery",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "mppt-victron-100-30",
    category: "mppt_controller",
    sizeClass: "30 A",
    asin: "B073ZJ3L13",
    verifiedTitle:
      "Victron Energy SmartSolar MPPT 100V 30 amp 12/24-Volt Solar Charge Controller (Bluetooth)",
    brand: "Victron Energy",
    model: "SmartSolar MPPT 100/30",
    ratedAmps: 30,
    supportedBatteryVoltages: [12, 24],
    maxPvVoc: 100,
    outputVoltage: "12V / 24V DC",
    fuelOrChemistry: "MPPT",
    specSummary: "30A charge current, 100V max PV Voc, 12V/24V",
    specSourceUrl:
      "https://www.victronenergy.com/media/pg/Manual_SmartSolar_MPPT_100-30__100-50/en/technical-specifications.html",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "mppt-victron-100-50",
    category: "mppt_controller",
    sizeClass: "40 A",
    asin: "B073ZJ43L1",
    verifiedTitle:
      "Victron Energy SmartSolar MPPT Solar Charge Controller 100V, 50A, 12/24V",
    brand: "Victron Energy",
    model: "SmartSolar MPPT 100/50",
    ratedAmps: 50,
    supportedBatteryVoltages: [12, 24],
    maxPvVoc: 100,
    outputVoltage: "12V / 24V DC",
    fuelOrChemistry: "MPPT",
    specSummary: "50A charge current (covers 40A class), 100V max PV Voc, 12V/24V",
    specSourceUrl:
      "https://www.victronenergy.com/media/pg/Manual_SmartSolar_MPPT_100-30__100-50/en/technical-specifications.html",
    specCheckedDate: "2026-12-14",
  },
  {
    id: "mppt-victron-150-60",
    category: "mppt_controller",
    sizeClass: "60 A",
    asin: "B09KJ33MFS",
    verifiedTitle:
      "Victron Energy SmartSolar MPPT Tr Charge Controller 150V, 60A, 12/24/36/48V",
    brand: "Victron Energy",
    model: "SmartSolar MPPT 150/60-Tr",
    ratedAmps: 60,
    supportedBatteryVoltages: [12, 24, 36, 48],
    maxPvVoc: 150,
    outputVoltage: "12V / 24V / 36V / 48V DC",
    fuelOrChemistry: "MPPT",
    specSummary: "60A charge current, 150V max PV Voc, 12V to 48V",
    specSourceUrl:
      "https://www.victronenergy.com/upload/documents/Datasheet-SmartSolar-charge-controller-MPPT-150-60-&-150-70-EN.pdf",
    specCheckedDate: "2026-12-14",
  },
];

export const PRODUCT_PICK_SELECTION_NOTE =
  "Picked by rated watts, voltage, surge rating and array limits from manufacturer spec sheets. We have not tested these products.";

export function getAmazonProductUrl(
  asin: string,
  cluster?: AffiliateCluster
): string {
  const tag = getAffiliateTagForCluster(cluster) || AMAZON_ASSOCIATE_TAG;
  return `https://www.amazon.com/dp/${encodeURIComponent(asin)}?tag=${tag}`;
}

function pickSmallest(
  candidates: ProductPick[],
  getSortValue: (pick: ProductPick) => number | undefined
): ProductPick | null {
  if (candidates.length === 0) return null;
  const sorted = [...candidates].sort(
    (a, b) => (getSortValue(a) ?? 0) - (getSortValue(b) ?? 0)
  );
  return sorted[0];
}

function isPositiveFinite(n: number | undefined): n is number {
  return typeof n === "number" && Number.isFinite(n) && n > 0;
}

/**
 * Selects the smallest verified ProductPick whose rating and electrical limits
 * (voltage, 240V capability, array cold Voc, and units) satisfy the typed
 * requirement, or returns null when no verified product qualifies.
 */
export function matchProductPickForResult(
  requirement: ProductMatchRequirement | undefined
): ProductPick | null {
  if (!requirement) return null;

  switch (requirement.kind) {
    case "generator": {
      if (!isPositiveFinite(requirement.planningWatts)) return null;
      const candidates = PRODUCT_PICKS.filter((p) => {
        if (p.category !== "generator") return false;
        if (!isPositiveFinite(p.ratedRunningWatts)) return false;
        if (p.ratedRunningWatts < requirement.planningWatts) return false;
        if (requirement.needs240V && !p.has240V) return false;
        return true;
      });
      return pickSmallest(candidates, (p) => p.ratedRunningWatts);
    }

    case "battery": {
      if (!isPositiveFinite(requirement.requiredAh)) return null;
      if (requirement.bankVoltage !== 12) return null;
      const candidates = PRODUCT_PICKS.filter((p) => {
        if (p.category !== "lifepo4_battery") return false;
        if (p.bankVoltage !== 12) return false;
        if (!isPositiveFinite(p.capacityAh)) return false;
        return p.capacityAh >= requirement.requiredAh;
      });
      return pickSmallest(candidates, (p) => p.capacityAh);
    }

    case "mppt": {
      if (requirement.controllerType === "pwm") return null;
      if (!isPositiveFinite(requirement.requiredAmps)) return null;
      if (!isPositiveFinite(requirement.batteryVoltage)) return null;
      if (!isPositiveFinite(requirement.coldVocVolts)) return null;
      const coldVoc = requirement.coldVocVolts;
      const candidates = PRODUCT_PICKS.filter((p) => {
        if (p.category !== "mppt_controller") return false;
        if (!isPositiveFinite(p.ratedAmps)) return false;
        if (p.ratedAmps < requirement.requiredAmps) return false;
        if (!p.supportedBatteryVoltages?.includes(requirement.batteryVoltage)) {
          return false;
        }
        if (!isPositiveFinite(p.maxPvVoc) || p.maxPvVoc < coldVoc) {
          return false;
        }
        return true;
      });
      return pickSmallest(candidates, (p) => p.ratedAmps);
    }

    case "ups": {
      if (!isPositiveFinite(requirement.loadWatts)) return null;
      const candidates = PRODUCT_PICKS.filter((p) => {
        if (p.category !== "power_station") return false;
        if (!isPositiveFinite(p.continuousAcWatts)) return false;
        return p.continuousAcWatts >= requirement.loadWatts;
      });
      return pickSmallest(candidates, (p) => p.continuousAcWatts);
    }

    default:
      return null;
  }
}
