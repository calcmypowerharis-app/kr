import { describe, expect, it } from "vitest";
import { DEFAULT_APPLIANCES } from "../generator-size";
import {
  APPLIANCE_WATTAGE_DATA,
  CATEGORY_OPTIONS,
  filterWattageChartData,
  calculateSelectedWattageSummary,
  WattageChartItem,
} from "../generator-wattage-chart";

describe("Generator Wattage Chart Logic & Dataset", () => {
  describe("1. Dataset Integrity & Engineering Constraints", () => {
    it("contains at least 35 verified US appliance wattage entries", () => {
      expect(APPLIANCE_WATTAGE_DATA.length).toBeGreaterThanOrEqual(35);
    });

    it("verifies all entries have valid positive running watts and starting watts >= running watts", () => {
      for (const item of APPLIANCE_WATTAGE_DATA) {
        expect(item.runningWatts).toBeGreaterThan(0);
        expect(item.startingWatts).toBeGreaterThanOrEqual(item.runningWatts);
        expect(item.surgeDelta).toBe(item.startingWatts - item.runningWatts);
        expect(item.name.trim().length).toBeGreaterThan(3);
        expect(item.notes.trim().length).toBeGreaterThan(15);
      }
    });

    it("ensures purely resistive loads have exactly zero surge delta", () => {
      const resistiveLoads = APPLIANCE_WATTAGE_DATA.filter(
        (item) => item.surgeType === "Purely Resistive"
      );
      expect(resistiveLoads.length).toBeGreaterThanOrEqual(3);
      for (const item of resistiveLoads) {
        expect(item.surgeDelta).toBe(0);
        expect(item.startingWatts).toBe(item.runningWatts);
      }
    });

    it("ensures locked-rotor motor loads have positive surge delta", () => {
      const motorLoads = APPLIANCE_WATTAGE_DATA.filter(
        (item) => item.surgeType === "Locked-Rotor Motor"
      );
      expect(motorLoads.length).toBeGreaterThanOrEqual(10);
      for (const item of motorLoads) {
        expect(item.surgeDelta).toBeGreaterThan(0);
        expect(item.startingWatts).toBeGreaterThan(item.runningWatts);
      }
    });

    it("maps all items to valid defined category options", () => {
      const validCategories = new Set(
        CATEGORY_OPTIONS.filter((c) => c.id !== "all").map((c) => c.id)
      );
      for (const item of APPLIANCE_WATTAGE_DATA) {
        expect(validCategories.has(item.category)).toBe(true);
      }
    });
  });

  describe("2. Filtering and Sorting Engine", () => {
    it("returns all items when filter options are default or empty", () => {
      const result = filterWattageChartData(APPLIANCE_WATTAGE_DATA);
      expect(result.length).toBe(APPLIANCE_WATTAGE_DATA.length);
    });

    it("filters correctly by specific category", () => {
      const kitchenItems = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        category: "Kitchen & Refrigeration",
      });
      expect(kitchenItems.length).toBeGreaterThanOrEqual(5);
      for (const item of kitchenItems) {
        expect(item.category).toBe("Kitchen & Refrigeration");
      }

      const hvacItems = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        category: "Heating & Cooling",
      });
      expect(hvacItems.length).toBeGreaterThanOrEqual(5);
      for (const item of hvacItems) {
        expect(item.category).toBe("Heating & Cooling");
      }
    });

    it("filters correctly by search query matching name, notes, or watts", () => {
      const compressorResults = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        query: "compressor",
      });
      expect(compressorResults.length).toBeGreaterThanOrEqual(2);

      const sumpPumpResults = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        query: "sump pump",
      });
      expect(sumpPumpResults.length).toBeGreaterThanOrEqual(2);

      const wattResults = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        query: "1500",
      });
      expect(wattResults.length).toBeGreaterThanOrEqual(3);
    });

    it("combines category and query filters accurately", () => {
      const result = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        category: "Heating & Cooling",
        query: "window",
      });
      expect(result.length).toBe(2);
      expect(result.every((r) => r.category === "Heating & Cooling")).toBe(true);
      expect(result.every((r) => r.name.toLowerCase().includes("window"))).toBe(true);
    });

    it("sorts correctly by runningWatts descending by default", () => {
      const sorted = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        sortBy: "runningWatts",
        sortOrder: "desc",
      });
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].runningWatts).toBeGreaterThanOrEqual(sorted[i + 1].runningWatts);
      }
    });

    it("sorts correctly by startingWatts ascending", () => {
      const sorted = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        sortBy: "startingWatts",
        sortOrder: "asc",
      });
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].startingWatts).toBeLessThanOrEqual(sorted[i + 1].startingWatts);
      }
    });

    it("sorts correctly by name alphabetically", () => {
      const sorted = filterWattageChartData(APPLIANCE_WATTAGE_DATA, {
        sortBy: "name",
        sortOrder: "asc",
      });
      for (let i = 0; i < sorted.length - 1; i++) {
        expect(sorted[i].name.localeCompare(sorted[i + 1].name)).toBeLessThanOrEqual(0);
      }
    });
  });

  describe("Refrigerator consistency with generator size calculator", () => {
    it("chart row matches the calculator catalog and stays in a modern-fridge range", () => {
      const chart = APPLIANCE_WATTAGE_DATA.find((i) => i.id === "refrigerator-standard")!;
      const calc = DEFAULT_APPLIANCES.find((a) => a.id === "refrigerator_freezer_modern")!;
      expect(chart.runningWatts).toBe(calc.defaultRunningWatts);
      expect(chart.startingWatts).toBe(calc.defaultStartingWatts);
      expect(chart.runningWatts).toBeGreaterThanOrEqual(100);
      expect(chart.runningWatts).toBeLessThanOrEqual(250);
      expect(chart.surgeDelta).toBe(chart.startingWatts - chart.runningWatts);
    });
  });

  describe("3. Lightweight Appliance Reference Comparison", () => {
    it("returns zero metrics for empty selection", () => {
      const summary = calculateSelectedWattageSummary([]);
      expect(summary.selectedCount).toBe(0);
      expect(summary.totalRunningWatts).toBe(0);
      expect(summary.largestSurgeDelta).toBe(0);
      expect(summary.largestSurgeAppliance).toBe("None");
    });

    it("calculates single appliance accurately", () => {
      const fridge = APPLIANCE_WATTAGE_DATA.find((i) => i.id === "refrigerator-standard")!;
      const summary = calculateSelectedWattageSummary([fridge]);

      expect(summary.selectedCount).toBe(1);
      expect(summary.totalRunningWatts).toBe(180);
      expect(summary.largestSurgeDelta).toBe(1020);
      expect(summary.largestSurgeAppliance).toBe(fridge.name);
    });

    it("evaluates combined running wattage and largest surge delta across multiple appliances", () => {
      const fridge = APPLIANCE_WATTAGE_DATA.find((i) => i.id === "refrigerator-standard")!; // 180W run, 1200W start (delta 1020)
      const windowAC = APPLIANCE_WATTAGE_DATA.find((i) => i.id === "window-ac-12k")!; // 1200W run, 2800W start (delta 1600)
      const tv = APPLIANCE_WATTAGE_DATA.find((i) => i.id === "smart-tv-65")!; // 120W run, 120W start (delta 0)

      const summary = calculateSelectedWattageSummary([fridge, windowAC, tv]);

      expect(summary.selectedCount).toBe(3);
      // Total Running: 180 + 1200 + 120 = 1500 W
      expect(summary.totalRunningWatts).toBe(1500);
      // Largest surge delta is Window AC: 1600 W
      expect(summary.largestSurgeDelta).toBe(1600);
      expect(summary.largestSurgeAppliance).toBe(windowAC.name);
    });

    it("handles workshop load benchmark (Table Saw + Shop Vac + Battery Charger)", () => {
      const tableSaw = APPLIANCE_WATTAGE_DATA.find((i) => i.id === "table-saw")!; // 1800W run, 3800W start (delta 2000)
      const shopVac = APPLIANCE_WATTAGE_DATA.find((i) => i.id === "shop-vacuum")!; // 1200W run, 2000W start (delta 800)
      const charger = APPLIANCE_WATTAGE_DATA.find((i) => i.id === "battery-charger-12v")!; // 250W run, 250W start (delta 0)

      const summary = calculateSelectedWattageSummary([tableSaw, shopVac, charger]);

      expect(summary.selectedCount).toBe(3);
      expect(summary.totalRunningWatts).toBe(3250); // 1800 + 1200 + 250
      expect(summary.largestSurgeDelta).toBe(2000);
      expect(summary.largestSurgeAppliance).toBe(tableSaw.name);
    });
  });
});
