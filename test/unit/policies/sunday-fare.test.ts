import { describe, expect, it } from "vitest";
import { SundayFare } from "@/core/domain/policies/sunday-fare";
import { Distance } from "@/core/domain/value-objects/distance";

describe("SundayFare Strategy", () => {
  const strategy = new SundayFare();

  describe("applies()", () => {
    it("should apply on Sunday morning", () => {
      const date = new Date("2018-10-07T10:00:00-03:00"); // Sunday
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply on Sunday afternoon", () => {
      const date = new Date("2018-10-07T15:00:00-03:00"); // Sunday
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply on Sunday at midnight", () => {
      const date = new Date("2018-10-07T00:00:00-03:00"); // Sunday
      expect(strategy.applies(date)).toBe(true);
    });

    it("should apply on Sunday at 23:59", () => {
      const date = new Date("2018-10-07T23:59:00-03:00"); // Sunday
      expect(strategy.applies(date)).toBe(true);
    });

    it("should NOT apply on Monday", () => {
      const date = new Date("2018-10-08T10:00:00-03:00"); // Monday
      expect(strategy.applies(date)).toBe(false);
    });

    it("should NOT apply on Wednesday", () => {
      const date = new Date("2018-10-10T10:00:00-03:00"); // Wednesday
      expect(strategy.applies(date)).toBe(false);
    });

    it("should NOT apply on Saturday", () => {
      const date = new Date("2018-10-06T10:00:00-03:00"); // Saturday
      expect(strategy.applies(date)).toBe(false);
    });
  });

  describe("calculate()", () => {
    it("should calculate fare at 3.0 per unit", () => {
      const result = strategy.calculate(new Distance(10));
      expect(result).toBe(30);
    });

    it("should calculate fare for 1000 units", () => {
      const result = strategy.calculate(new Distance(1000));
      expect(result).toBe(3000);
    });

    it("should handle decimal distances", () => {
      const result = strategy.calculate(new Distance(10.5));
      expect(result).toBe(31.5);
    });
  });
});
