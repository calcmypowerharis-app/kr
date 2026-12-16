import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  HOUSE_CHART_SPECS,
  HOUSE_GENERATOR_SIZE_CHART,
  HOUSE_QUICK_ANSWER_SUMMARY,
  HOUSE_FAQ_DATA,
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

  it("ensures all house FAQ and quick-answer ranges overlap their matching chart row", () => {
    const parseWattRanges = (text: string): [number, number][] => {
      const out: [number, number][] = [];
      const wMatches = text.matchAll(/(\d[\d,]*)\s+to\s+(\d[\d,]*)\s+W\b/g);
      for (const m of wMatches) {
        out.push([Number(m[1].replace(/,/g, "")), Number(m[2].replace(/,/g, ""))]);
      }
      const kwMatches = text.matchAll(/(\d[\d,]*)\s+to\s+(\d[\d,]*)\s+kW\b/g);
      for (const m of kwMatches) {
        out.push([
          Number(m[1].replace(/,/g, "")) * 1000,
          Number(m[2].replace(/,/g, "")) * 1000,
        ]);
      }
      return out;
    };

    const rowMap = new Map(HOUSE_GENERATOR_SIZE_CHART.map((r) => [r.id, r]));
    const overlaps = (a: [number, number], b: [number, number]) =>
      a[0] <= b[1] && b[0] <= a[1];

    const textsToCheck = [
      HOUSE_QUICK_ANSWER_SUMMARY.text,
      ...HOUSE_FAQ_DATA.map((f) => f.answer),
    ];

    for (const txt of textsToCheck) {
      const ranges = parseWattRanges(txt);
      for (const range of ranges) {
        const matchingRows = HOUSE_GENERATOR_SIZE_CHART.filter((r) =>
          overlaps(range, [r.minWatts, r.maxWatts])
        );
        expect(
          matchingRows.length,
          `Range ${range[0]}-${range[1]} W in "${txt}" does not overlap any house chart row`
        ).toBeGreaterThanOrEqual(1);
      }
    }

    expect(
      overlaps(
        [rowMap.get("whole_house_managed")!.minWatts, rowMap.get("whole_house_managed")!.maxWatts],
        [18000, 22000]
      )
    ).toBe(true);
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

  it("ensures every literal W or kW range in home-standby-generator-sizes/page.tsx overlaps HOUSE_GENERATOR_SIZE_CHART", () => {
    const pagePath = path.join(
      process.cwd(),
      "src",
      "app",
      "home-standby-generator-sizes",
      "page.tsx"
    );
    const source = fs.readFileSync(pagePath, "utf8");
    const overlaps = (a: [number, number], b: [number, number]) =>
      a[0] <= b[1] && b[0] <= a[1];

    const wMatches = [...source.matchAll(/(\d[\d,]*)\s+to\s+(\d[\d,]*)\s+W\b/g)];
    const kwMatches = [...source.matchAll(/(\d[\d,]*)\s+to\s+(\d[\d,]*)\s+kW\b/g)];
    const ranges: [number, number][] = [
      ...wMatches.map(
        (m): [number, number] => [
          Number(m[1].replace(/,/g, "")),
          Number(m[2].replace(/,/g, "")),
        ]
      ),
      ...kwMatches.map(
        (m): [number, number] => [
          Number(m[1].replace(/,/g, "")) * 1000,
          Number(m[2].replace(/,/g, "")) * 1000,
        ]
      ),
    ];

    for (const range of ranges) {
      const matchesChart = HOUSE_GENERATOR_SIZE_CHART.some((row) =>
        overlaps(range, [row.minWatts, row.maxWatts])
      );
      expect(
        matchesChart,
        `Range ${range[0]}-${range[1]} W in standby guide does not match HOUSE_GENERATOR_SIZE_CHART`
      ).toBe(true);
    }
  });
});
