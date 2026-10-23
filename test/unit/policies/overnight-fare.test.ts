import { describe, expect, it } from "vitest";
import { OvernightFare } from "@/core/domain/policies/overnight-fare";
import { Distance } from "@/core/domain/value-objects/distance";

describe("OvernightFare Strategy", () => {
  const strategy = new OvernightFare();

  describe("applies()", () => {
    it("should apply at 22:00", () => {
      const date = new Date("2018-10-10T22:00:00-03:00");
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply at 23:00", () => {
      const date = new Date("2018-10-10T23:00:00-03:00");
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply at 00:00 (midnight)", () => {
      const date = new Date("2018-10-10T00:00:00-03:00");
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply at 05:59", () => {
      const date = new Date("2018-10-10T05:59:00-03:00");
      expect(strategy.applies(date)).toBe(true);
    });

    it("should NOT apply at 06:00", () => {
      const date = new Date("2018-10-10T06:00:00-03:00");
      expect(strategy.applies(date)).toBe(false);
    });

    it("should NOT apply at 21:59", () => {
      const date = new Date("2018-10-10T21:59:00-03:00");
      expect(strategy.applies(date)).toBe(false);
    });

    it("should NOT apply at 10:00", () => {
      const date = new Date("2018-10-10T10:00:00-03:00");
      expect(strategy.applies(date)).toBe(false);
    });
  });

  describe("calculate()", () => {
    it("should calculate fare at 3.9 per unit", () => {
      const result = strategy.calculate(new Distance(10));
      expect(result).toBe(39);
    });

    it("should calculate fare for 1000 units", () => {
      const result = strategy.calculate(new Distance(1000));
      expect(result).toBe(3900);
    });

    it("should handle decimal distances", () => {
      const result = strategy.calculate(new Distance(10.5));
      expect(result).toBeCloseTo(40.95, 2);
    });
  });
});
