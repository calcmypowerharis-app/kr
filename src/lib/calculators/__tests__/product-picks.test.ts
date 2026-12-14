import { describe, it, expect } from "vitest";
import {
  PRODUCT_PICKS,
  PRODUCT_PICKS_ENABLED,
  getAmazonProductUrl,
  matchProductPickForResult,
} from "@/lib/monetization/product-picks";

describe("Result-Matched Product Picks (Task F)", () => {
  it("keeps PRODUCT_PICKS_ENABLED false behind the review gate", () => {
    expect(PRODUCT_PICKS_ENABLED).toBe(false);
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

  it("property sweep: every returned pick has rating >= requirement across all categories", () => {
    // Generators: 1 to 30,000 W in steps of 50
    for (let w = 1; w <= 30000; w += 50) {
      const pick = matchProductPickForResult("generator-size-calculator", w);
      if (pick !== null) {
        expect(pick.category).toBe("generator");
        expect(pick.ratedRunningWatts).toBeTypeOf("number");
        expect(pick.ratedRunningWatts!).toBeGreaterThanOrEqual(w);
      }
    }

    // Batteries: 1 to 500 Ah in steps of 5
    for (let ah = 1; ah <= 500; ah += 5) {
      const pick = matchProductPickForResult("battery-capacity-calculator", ah);
      if (pick !== null) {
        expect(pick.category).toBe("lifepo4_battery");
        expect(pick.capacityAh).toBeTypeOf("number");
        expect(pick.capacityAh!).toBeGreaterThanOrEqual(ah);
      }
    }

    // Power stations: 1 to 3,000 Wh in steps of 25
    for (let wh = 1; wh <= 3000; wh += 25) {
      const pick = matchProductPickForResult("ups-battery-backup-calculator", wh);
      if (pick !== null) {
        expect(pick.category).toBe("power_station");
        expect(pick.capacityWh).toBeTypeOf("number");
        expect(pick.capacityWh!).toBeGreaterThanOrEqual(wh);
      }
    }

    // MPPT charge controllers: 1 to 120 A in steps of 1
    for (let a = 1; a <= 120; a += 1) {
      const pick = matchProductPickForResult("solar-charge-controller-calculator", a, {
        controllerType: "mppt",
      });
      if (pick !== null) {
        expect(pick.category).toBe("mppt_controller");
        expect(pick.ratedAmps).toBeTypeOf("number");
        expect(pick.ratedAmps!).toBeGreaterThanOrEqual(a);
      }
    }
  });

  it("passes all regression cases without recommending undersized gear", () => {
    // 5,188 W (RV example) must not return 5,000 W Champion 100519; returns 7,500 W WGen7500c
    const rvPick = matchProductPickForResult("generator-size-calculator", 5188);
    expect(rvPick?.id).toBe("gen-westinghouse-wgen7500c");
    expect(rvPick?.ratedRunningWatts).toBeGreaterThanOrEqual(5188);

    // 21,181 W (whole-house chart row) exceeds max verified generator (9,500 W) -> null
    expect(matchProductPickForResult("generator-size-calculator", 21181)).toBeNull();

    // 140 Ah exceeds 100 Ah battery -> returns 200 Ah battery
    const bat140 = matchProductPickForResult("battery-capacity-calculator", 140);
    expect(bat140?.id).toBe("bat-litime-12v-200ah");
    expect(bat140?.capacityAh).toBeGreaterThanOrEqual(140);

    // 280 Ah exceeds max verified battery (200 Ah) -> null
    expect(matchProductPickForResult("battery-capacity-calculator", 280)).toBeNull();

    // 1,800 Wh exceeds max verified power station (1,024 Wh) -> null
    expect(matchProductPickForResult("ups-battery-backup-calculator", 1800)).toBeNull();

    // 80 A exceeds max verified MPPT controller (60 A) -> null
    expect(
      matchProductPickForResult("solar-charge-controller-calculator", 80, {
        controllerType: "mppt",
      })
    ).toBeNull();

    // PWM controller never recommends an MPPT unit
    expect(
      matchProductPickForResult("solar-charge-controller-calculator", 30, {
        controllerType: "pwm",
      })
    ).toBeNull();
  });

  it("returns null for invalid, zero, or unsupported slugs", () => {
    expect(matchProductPickForResult("generator-size-calculator", 0)).toBeNull();
    expect(matchProductPickForResult("generator-size-calculator", -100)).toBeNull();
    expect(matchProductPickForResult("watts-to-amps-calculator", 15)).toBeNull();
  });
});
