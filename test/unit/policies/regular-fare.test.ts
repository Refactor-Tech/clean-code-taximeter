import { describe, expect, it } from "vitest";
import { RegularFare } from "@/core/domain/policies/regular-fare";
import { Distance } from "@/core/domain/value-objects/distance";

describe("RegularFare Strategy", () => {
  const strategy = new RegularFare();

  describe("applies()", () => {
    it("should always apply (fallback strategy)", () => {
      const date = new Date("2018-10-10T10:00:00-03:00"); // Wednesday morning
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply on weekday morning", () => {
      const date = new Date("2018-10-09T08:00:00-03:00"); // Tuesday
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply on weekday afternoon", () => {
      const date = new Date("2018-10-11T15:00:00-03:00"); // Thursday
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply on Saturday", () => {
      const date = new Date("2018-10-06T10:00:00-03:00"); // Saturday
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply even on Sunday (but will be overridden)", () => {
      const date = new Date("2018-10-07T10:00:00-03:00"); // Sunday
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply even at night (but will be overridden)", () => {
      const date = new Date("2018-10-10T23:00:00-03:00");
      expect(strategy.applies(date)).toBe(true);
    });
  });

  describe("calculate()", () => {
    it("should calculate fare at 2.1 per unit", () => {
      const result = strategy.calculate(new Distance(10));
      expect(result).toBe(21);
    });

    it("should calculate fare for 1000 units", () => {
      const result = strategy.calculate(new Distance(1000));
      expect(result).toBe(2100);
    });

    it("should handle decimal distances", () => {
      const result = strategy.calculate(new Distance(10.5));
      expect(result).toBe(22.05);
    });
  });
});
