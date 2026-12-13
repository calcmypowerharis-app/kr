import { describe, it, expect } from "vitest";
import {
  continuousLoadMinimumBreakerAmps,
  nextStandardBreakerAmps,
} from "@/lib/units";

describe("continuous load breaker sizing (NEC 125% rule)", () => {
  it("1,500W at 120V (12.5A) needs a 15.6A minimum and a 20A standard breaker", () => {
    const min = continuousLoadMinimumBreakerAmps(1500 / 120);
    expect(min).toBeCloseTo(15.625, 3);
    expect(nextStandardBreakerAmps(min)).toBe(20);
  });

  it("a 12A continuous load fits exactly on a 15A breaker", () => {
    const min = continuousLoadMinimumBreakerAmps(12);
    expect(min).toBe(15);
    expect(nextStandardBreakerAmps(min)).toBe(15);
  });

  it("16A continuous needs exactly 20A, 16.1A needs 25A", () => {
    expect(nextStandardBreakerAmps(continuousLoadMinimumBreakerAmps(16))).toBe(20);
    expect(nextStandardBreakerAmps(continuousLoadMinimumBreakerAmps(16.1))).toBe(25);
  });

  it("small loads round up to the smallest 15A rating", () => {
    expect(nextStandardBreakerAmps(continuousLoadMinimumBreakerAmps(0.5))).toBe(15);
  });

  it("ignores floating point noise at a boundary", () => {
    expect(nextStandardBreakerAmps(20.0000000001)).toBe(20);
  });

  it("returns 0 / null for zero, negative, NaN and out-of-table inputs", () => {
    expect(continuousLoadMinimumBreakerAmps(0)).toBe(0);
    expect(continuousLoadMinimumBreakerAmps(-5)).toBe(0);
    expect(continuousLoadMinimumBreakerAmps(NaN)).toBe(0);
    expect(nextStandardBreakerAmps(0)).toBeNull();
    expect(nextStandardBreakerAmps(NaN)).toBeNull();
    expect(nextStandardBreakerAmps(601)).toBeNull();
  });
});
