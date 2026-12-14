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

  it("ensures every product pick has an ASIN, specSourceUrl, specCheckedDate, and no prices", () => {
    expect(PRODUCT_PICKS.length).toBeGreaterThanOrEqual(10);
    for (const pick of PRODUCT_PICKS) {
      expect(pick.asin).toMatch(/^[A-Z0-9]{10}$/);
      expect(pick.specSourceUrl.startsWith("https://")).toBe(true);
      expect(pick.specCheckedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(pick.specSummary).not.toMatch(/\$\d/);
      const url = getAmazonProductUrl(pick.asin, "generators");
      expect(url).toBe(`https://www.amazon.com/dp/${pick.asin}?tag=thedeskriser2-20`);
    }
  });

  it("matches generator size boundaries and falls back when a class has no verified ASIN", () => {
    expect(matchProductPickForResult("generator-size-calculator", 2000)?.sizeClass).toBe(
      "2,000 to 2,500 W"
    );
    expect(matchProductPickForResult("generator-size-calculator", 2500)?.sizeClass).toBe(
      "2,000 to 2,500 W"
    );
    expect(matchProductPickForResult("generator-size-calculator", 3500)?.sizeClass).toBe(
      "3,500 to 4,500 W"
    );
    expect(matchProductPickForResult("generator-size-calculator", 4500)?.sizeClass).toBe(
      "3,500 to 4,500 W"
    );
    // 5,000-7,500 W currently has no verified ASIN -> returns null (search fallback)
    expect(matchProductPickForResult("generator-size-calculator", 5188)).toBeNull();
    expect(matchProductPickForResult("generator-size-calculator", 9500)?.sizeClass).toBe(
      "9,000 W and up"
    );
  });

  it("matches battery capacity, power station Wh, and MPPT controller amp boundaries", () => {
    expect(matchProductPickForResult("battery-capacity-calculator", 100)?.capacityAh).toBe(100);
    expect(matchProductPickForResult("battery-capacity-calculator", 200)?.capacityAh).toBe(200);
    expect(matchProductPickForResult("battery-capacity-calculator", 500)).toBeNull();

    expect(matchProductPickForResult("ups-battery-backup-calculator", 600)?.sizeClass).toBe(
      "500 to 1,000 Wh"
    );
    expect(matchProductPickForResult("ups-battery-backup-calculator", 1200)?.sizeClass).toBe(
      "1,000 to 2,000 Wh"
    );
    expect(matchProductPickForResult("ups-battery-backup-calculator", 2500)?.sizeClass).toBe(
      "2,000 Wh and up"
    );

    expect(
      matchProductPickForResult("solar-charge-controller-calculator", 30, {
        controllerType: "mppt",
      })?.ratedAmps
    ).toBe(30);
    expect(
      matchProductPickForResult("solar-charge-controller-calculator", 40, {
        controllerType: "mppt",
      })?.ratedAmps
    ).toBe(50);
    expect(
      matchProductPickForResult("solar-charge-controller-calculator", 60, {
        controllerType: "mppt",
      })?.ratedAmps
    ).toBe(60);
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
