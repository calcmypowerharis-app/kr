import { describe, it, expect } from "vitest";
import {
  HOUSE_CHART_SPECS,
  HOUSE_GENERATOR_SIZE_CHART,
  RV_WORKED_EXAMPLE_SPECS,
  RV_GENERATOR_WORKED_EXAMPLES,
  buildAppliancesFromSpec,
} from "../generator-size-chart";
import { calculateGeneratorSize } from "../generator-size";

describe("House & RV Generator Size Charts (Single Source of Truth)", () => {
  it("computes every house chart row directly from DEFAULT_APPLIANCES and calculateGeneratorSize", () => {
    expect(HOUSE_GENERATOR_SIZE_CHART.length).toBe(5);
    HOUSE_CHART_SPECS.forEach((spec, idx) => {
      const expected = calculateGeneratorSize({
        appliances: buildAppliancesFromSpec(spec.items),
        powerFactor: 1.0,
      });
      const row = HOUSE_GENERATOR_SIZE_CHART[idx];
      expect(row.id).toBe(spec.id);
      expect(row.runningWatts).toBe(expected.totalRunningWatts);
      expect(row.startingWatts).toBe(expected.peakStartingDemand);
      expect(row.planningWatts).toBe(expected.planningCapacityWatts);
    });
  });

  it("ensures every house chart suggested class range contains its calculated planning watts", () => {
    for (const row of HOUSE_GENERATOR_SIZE_CHART) {
      const roundedPlanning = Math.round(row.planningWatts);
      if (!row.exceptionReason) {
        expect(
          roundedPlanning,
          `${row.id} planningWatts (${roundedPlanning}) is below minWatts (${row.minWatts})`
        ).toBeGreaterThanOrEqual(row.minWatts);
        expect(
          roundedPlanning,
          `${row.id} planningWatts (${roundedPlanning}) exceeds maxWatts (${row.maxWatts})`
        ).toBeLessThanOrEqual(row.maxWatts);
      }
      expect(row.suggestedClass).toContain(row.minWatts.toLocaleString("en-US"));
      expect(row.suggestedClass).toContain(row.maxWatts.toLocaleString("en-US"));
    }
  });

  it("computes every RV worked example directly from DEFAULT_APPLIANCES and calculateGeneratorSize", () => {
    expect(RV_GENERATOR_WORKED_EXAMPLES.length).toBe(3);
    RV_WORKED_EXAMPLE_SPECS.forEach((spec, idx) => {
      const expected = calculateGeneratorSize({
        appliances: buildAppliancesFromSpec(spec.items),
        powerFactor: 1.0,
      });
      const row = RV_GENERATOR_WORKED_EXAMPLES[idx];
      expect(row.id).toBe(spec.id);
      expect(row.runningWatts).toBe(expected.totalRunningWatts);
      expect(row.startingWatts).toBe(expected.peakStartingDemand);
      expect(row.planningWatts).toBe(expected.planningCapacityWatts);
    });
  });
});
