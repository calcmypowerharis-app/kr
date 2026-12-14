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
  ratedRunningWatts?: number;
  surgeWatts?: number;
  capacityWh?: number;
  capacityAh?: number;
  ratedAmps?: number;
  outputVoltage: string;
  fuelOrChemistry: string;
  specSummary: string;
  specSourceUrl: string;
  specCheckedDate: string;
}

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
    ratedRunningWatts: 1850,
    surgeWatts: 2500,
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
    ratedRunningWatts: 3900,
    surgeWatts: 5000,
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
    ratedRunningWatts: 5000,
    surgeWatts: 6250,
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
    ratedRunningWatts: 7500,
    surgeWatts: 9500,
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
    ratedRunningWatts: 9500,
    surgeWatts: 12500,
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
    ratedRunningWatts: 1500,
    capacityWh: 1024,
    outputVoltage: "120V AC / 12V DC",
    fuelOrChemistry: "LiFePO4",
    specSummary: "1,024 Wh, 1,500W AC output, LiFePO4",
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
    capacityWh: 1280,
    capacityAh: 100,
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
    capacityWh: 2560,
    capacityAh: 200,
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
    outputVoltage: "12V / 24V / 36V / 48V DC",
    fuelOrChemistry: "MPPT",
    specSummary: "60A charge current, 150V max PV Voc, 12V to 48V",
    specSourceUrl:
      "https://www.victronenergy.com/upload/documents/Datasheet-SmartSolar-charge-controller-MPPT-150-60-&-150-70-EN.pdf",
    specCheckedDate: "2026-12-14",
  },
];

export const PRODUCT_PICK_SELECTION_NOTE =
  "Picked by rated watts, surge rating and output voltage from manufacturer spec sheets. We have not tested these products.";

export function getAmazonProductUrl(
  asin: string,
  cluster?: AffiliateCluster
): string {
  const tag = getAffiliateTagForCluster(cluster) || AMAZON_ASSOCIATE_TAG;
  return `https://www.amazon.com/dp/${encodeURIComponent(asin)}?tag=${tag}`;
}

/**
 * Selects a result-matched ProductPick for the given calculator slug and
 * calculated numeric output, or returns null when no verified class fits
 * (caller should fall back to the existing Amazon search link).
 */
export function matchProductPickForResult(
  slug: string | undefined,
  value: number | undefined,
  options?: { controllerType?: "mppt" | "pwm" }
): ProductPick | null {
  if (!slug || typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return null;
  }

  switch (slug) {
    case "generator-size-calculator":
    case "generator-fuel-consumption-calculator": {
      if (value <= 2500) {
        return (
          PRODUCT_PICKS.find(
            (p) => p.category === "generator" && p.sizeClass === "2,000 to 2,500 W"
          ) ?? null
        );
      }
      if (value <= 4500) {
        return (
          PRODUCT_PICKS.find(
            (p) => p.category === "generator" && p.sizeClass === "3,500 to 4,500 W"
          ) ?? null
        );
      }
      if (value <= 7500) {
        if (value <= 6250) {
          return (
            PRODUCT_PICKS.find((p) => p.id === "gen-champion-100519") ??
            PRODUCT_PICKS.find(
              (p) => p.category === "generator" && p.sizeClass === "5,000 to 7,500 W"
            ) ??
            null
          );
        }
        return (
          PRODUCT_PICKS.find((p) => p.id === "gen-westinghouse-wgen7500c") ??
          PRODUCT_PICKS.find(
            (p) => p.category === "generator" && p.sizeClass === "5,000 to 7,500 W"
          ) ??
          null
        );
      }
      return (
        PRODUCT_PICKS.find(
          (p) => p.category === "generator" && p.sizeClass === "9,000 W and up"
        ) ?? null
      );
    }

    case "battery-capacity-calculator":
    case "solar-battery-calculator": {
      if (value <= 150) {
        return (
          PRODUCT_PICKS.find(
            (p) => p.category === "lifepo4_battery" && p.sizeClass === "100 Ah"
          ) ?? null
        );
      }
      if (value <= 300) {
        return (
          PRODUCT_PICKS.find(
            (p) => p.category === "lifepo4_battery" && p.sizeClass === "200 Ah"
          ) ?? null
        );
      }
      return null;
    }

    case "ups-battery-backup-calculator": {
      let sizeClass: string | null = null;
      if (value <= 1000) sizeClass = "500 to 1,000 Wh";
      else if (value <= 2000) sizeClass = "1,000 to 2,000 Wh";
      else sizeClass = "2,000 Wh and up";
      return (
        PRODUCT_PICKS.find(
          (p) => p.category === "power_station" && p.sizeClass === sizeClass
        ) ?? null
      );
    }

    case "solar-charge-controller-calculator": {
      if (options?.controllerType === "pwm") return null;
      let sizeClass: string | null = null;
      if (value <= 30) sizeClass = "30 A";
      else if (value <= 45) sizeClass = "40 A";
      else sizeClass = "60 A";
      return (
        PRODUCT_PICKS.find(
          (p) => p.category === "mppt_controller" && p.sizeClass === sizeClass
        ) ?? null
      );
    }

    default:
      return null;
  }
}
