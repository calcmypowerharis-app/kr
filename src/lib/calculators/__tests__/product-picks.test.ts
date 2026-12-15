import { describe, it, expect } from "vitest";
import {
  PRODUCT_PICKS,
  PRODUCT_PICKS_ENABLED,
  asWatts,
  getAmazonProductUrl,
  matchProductPickForResult,
} from "@/lib/monetization/product-picks";

describe("Result-Matched Product Picks (Task F)", () => {
  it("enables PRODUCT_PICKS_ENABLED after browser verification", () => {
    expect(PRODUCT_PICKS_ENABLED).toBe(true);
  });

  it("ensures every product pick has an ASIN, verifiedTitle, specSourceUrl, specCheckedDate, and no prices", () => {
    expect(PRODUCT_PICKS.length).toBeGreaterThanOrEqual(10);
    for (const pick of PRODUCT_PICKS) {
      expect(pick.asin).toMatch(/^[A-Z0-9]{10}$/);
      expect(pick.verifiedTitle.trim().length).toBeGreaterThan(10);
      expect(pick.specSourceUrl.startsWith("https://")).toBe(true);
      expect(pick.specCheckedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(pick.specSummary).not.toMatch(/\$\d/);
      const url = getAmazonProductUrl(pick.asin, "generators");
      expect(url).toBe(`https://www.amazon.com/dp/${pick.asin}?tag=thedeskriser2-20`);
    }
  });

  it("property sweep: generator picks satisfy ratedRunningWatts >= need, 240V, and RV outlet rules", () => {
    for (const isRvLoad of [false, true]) {
      for (const needs240V of [false, true]) {
        for (let w = 1; w <= 30000; w += 50) {
          const pick = matchProductPickForResult({
            kind: "generator",
            planningWatts: asWatts(w),
            needs240V,
            isRvLoad,
          });
          if (pick !== null) {
            expect(pick.category).toBe("generator");
            expect(pick.ratedRunningWatts).toBeTypeOf("number");
            expect(pick.ratedRunningWatts!).toBeGreaterThanOrEqual(w);
            if (isRvLoad) {
              expect(pick.rvOutlet).toBe("TT-30R");
            } else if (needs240V) {
              expect(pick.has240V).toBe(true);
            }
          }
        }
      }
    }

    // RV 30-Amp Summer (~6,688 W) must return null (search fallback), never WGen9500DF
    expect(
      matchProductPickForResult({
        kind: "generator",
        planningWatts: asWatts(6688),
        needs240V: false,
        isRvLoad: true,
      })
    ).toBeNull();
  });

  it("property sweep: battery picks match 12V only and return null for 24V and 48V banks", () => {
    for (const bankVoltage of [12, 24, 48]) {
      for (let ah = 1; ah <= 500; ah += 5) {
        const pick = matchProductPickForResult({
          kind: "battery",
          requiredAh: ah,
          bankVoltage,
        });
        if (bankVoltage !== 12) {
          expect(pick).toBeNull();
        } else if (pick !== null) {
          expect(pick.category).toBe("lifepo4_battery");
          expect(pick.bankVoltage).toBe(12);
          expect(pick.capacityAh!).toBeGreaterThanOrEqual(ah);
        }
      }
    }
  });

  it("property sweep: MPPT picks satisfy amps, battery voltage, and cold Voc >= array Voc", () => {
    for (const batteryVoltage of [12, 24, 36, 48]) {
      for (const coldVocVolts of [40, 80, 100, 120, 150, 180]) {
        for (let a = 1; a <= 120; a += 5) {
          const pick = matchProductPickForResult({
            kind: "mppt",
            requiredAmps: a,
            batteryVoltage,
            coldVocVolts,
            controllerType: "mppt",
          });
          if (pick !== null) {
            expect(pick.category).toBe("mppt_controller");
            expect(pick.ratedAmps!).toBeGreaterThanOrEqual(a);
            expect(pick.supportedBatteryVoltages).toContain(batteryVoltage);
            expect(pick.maxPvVoc!).toBeGreaterThanOrEqual(coldVocVolts);
          }
        }
      }
    }

    // Unknown cold Voc must return null
    expect(
      matchProductPickForResult({
        kind: "mppt",
        requiredAmps: 25,
        batteryVoltage: 12,
        coldVocVolts: undefined,
        controllerType: "mppt",
      })
    ).toBeNull();
  });

  it("property sweep: UPS picks compare continuousAcWatts >= loadWatts (watts vs watts only)", () => {
    for (let w = 1; w <= 3000; w += 25) {
      const pick = matchProductPickForResult({
        kind: "ups",
        loadWatts: asWatts(w),
      });
      if (pick !== null) {
        expect(pick.category).toBe("power_station");
        expect(pick.continuousAcWatts).toBeTypeOf("number");
        expect(pick.continuousAcWatts!).toBeGreaterThanOrEqual(w);
      }
    }
  });

  it("passes all 12 regression cases for safety, voltage, Voc, and units", () => {
    // 1. generator 3,600 W with 240V -> never iGen5000DFc (120V only); returns 240V Champion 100519
    const gen3600_240 = matchProductPickForResult({
      kind: "generator",
      planningWatts: asWatts(3600),
      needs240V: true,
    });
    expect(gen3600_240?.id).toBe("gen-champion-100519");
    expect(gen3600_240?.has240V).toBe(true);

    // 2. generator 3,600 W without 240V -> Westinghouse iGen5000DFc
    expect(
      matchProductPickForResult({
        kind: "generator",
        planningWatts: asWatts(3600),
        needs240V: false,
      })?.id
    ).toBe("gen-westinghouse-igen5000dfc");

    // 3. generator 5,188 W without 240V -> Westinghouse WGen9500DF (after WGen7500c removal)
    const rvPick = matchProductPickForResult({
      kind: "generator",
      planningWatts: asWatts(5188),
      needs240V: false,
    });
    expect(rvPick?.id).toBe("gen-westinghouse-wgen9500df");
    expect(rvPick?.ratedRunningWatts).toBeGreaterThanOrEqual(5188);

    // 4. generator 21,181 W -> null
    expect(
      matchProductPickForResult({
        kind: "generator",
        planningWatts: asWatts(21181),
        needs240V: true,
      })
    ).toBeNull();

    // 5. battery 140 Ah at 12V -> LiTime 200Ah
    expect(
      matchProductPickForResult({
        kind: "battery",
        requiredAh: 140,
        bankVoltage: 12,
      })?.id
    ).toBe("bat-litime-12v-200ah");

    // 6. battery 140 Ah at 48V -> null
    expect(
      matchProductPickForResult({
        kind: "battery",
        requiredAh: 140,
        bankVoltage: 48,
      })
    ).toBeNull();

    // 7. MPPT 25 A at 12V with Voc 80 -> Victron 100/30
    expect(
      matchProductPickForResult({
        kind: "mppt",
        requiredAmps: 25,
        batteryVoltage: 12,
        coldVocVolts: 80,
        controllerType: "mppt",
      })?.id
    ).toBe("mppt-victron-100-30");

    // 8. MPPT 25 A at 48V with Voc 80 -> Victron 150/60-Tr (only 48V-capable pick)
    expect(
      matchProductPickForResult({
        kind: "mppt",
        requiredAmps: 25,
        batteryVoltage: 48,
        coldVocVolts: 80,
        controllerType: "mppt",
      })?.id
    ).toBe("mppt-victron-150-60");

    // 9. MPPT 40 A at 24V with Voc 120 -> Victron 150/60-Tr (100/50 is 100V max)
    expect(
      matchProductPickForResult({
        kind: "mppt",
        requiredAmps: 40,
        batteryVoltage: 24,
        coldVocVolts: 120,
        controllerType: "mppt",
      })?.id
    ).toBe("mppt-victron-150-60");

    // 10. UPS 300 W -> Jackery Explorer 1000 v2 (1,500 W AC)
    expect(
      matchProductPickForResult({
        kind: "ups",
        loadWatts: asWatts(300),
      })?.id
    ).toBe("ps-jackery-1000-v2");

    // 11. UPS 1,100 W -> Jackery Explorer 1000 v2 (1,500 W AC)
    expect(
      matchProductPickForResult({
        kind: "ups",
        loadWatts: asWatts(1100),
      })?.id
    ).toBe("ps-jackery-1000-v2");

    // 12. UPS 2,000 W -> null (exceeds 1,500 W AC)
    expect(
      matchProductPickForResult({
        kind: "ups",
        loadWatts: asWatts(2000),
      })
    ).toBeNull();
  });

  it("returns null for invalid, zero, undefined, or PWM inputs", () => {
    expect(matchProductPickForResult(undefined)).toBeNull();
    expect(
      matchProductPickForResult({
        kind: "generator",
        planningWatts: asWatts(0),
        needs240V: false,
      })
    ).toBeNull();
    expect(
      matchProductPickForResult({
        kind: "mppt",
        requiredAmps: 30,
        batteryVoltage: 12,
        coldVocVolts: 80,
        controllerType: "pwm",
      })
    ).toBeNull();
  });
});
