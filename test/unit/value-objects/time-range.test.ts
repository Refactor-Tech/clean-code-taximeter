import { describe, expect, it } from "vitest";
import { TimeRange } from "@/core/domain/value-objects/time-range";

describe("TimeRange Value Object", () => {
  describe("Constructor", () => {
    it("should create valid time range", () => {
      const range = new TimeRange(22, 6);
      expect(range).toBeDefined();
    });

    it("should throw error for negative start hour", () => {
      expect(() => new TimeRange(-1, 6)).toThrow(
        "Start hour must be between 0 and 23"
      );
    });

    it("should throw error for start hour > 23", () => {
      expect(() => new TimeRange(24, 6)).toThrow(
        "Start hour must be between 0 and 23"
      );
    });

    it("should throw error for negative end hour", () => {
      expect(() => new TimeRange(22, -1)).toThrow(
        "End hour must be between 0 and 23"
      );
    });

    it("should throw error for end hour > 23", () => {
      expect(() => new TimeRange(22, 24)).toThrow(
        "End hour must be between 0 and 23"
      );
    });
  });

  describe("contains() - Overnight Period (22h-6h)", () => {
    const overnightRange = new TimeRange(22, 6);

    it("should return true at 22:00", () => {
      const date = new Date("2018-10-10T22:00:00-03:00");
      expect(overnightRange.contains(date)).toBe(true);
    });

    it("should return true at 23:59", () => {
      const date = new Date("2018-10-10T23:59:00-03:00");
      expect(overnightRange.contains(date)).toBe(true);
    });

    it("should return true at 00:00", () => {
      const date = new Date("2018-10-10T00:00:00-03:00");
      expect(overnightRange.contains(date)).toBe(true);
    });

    it("should return true at 05:59", () => {
      const date = new Date("2018-10-10T05:59:00-03:00");
      expect(overnightRange.contains(date)).toBe(true);
    });

    it("should return false at 06:00", () => {
      const date = new Date("2018-10-10T06:00:00-03:00");
      expect(overnightRange.contains(date)).toBe(false);
    });

    it("should return false at 21:59", () => {
      const date = new Date("2018-10-10T21:59:00-03:00");
      expect(overnightRange.contains(date)).toBe(false);
    });

    it("should return false at 10:00", () => {
      const date = new Date("2018-10-10T10:00:00-03:00");
      expect(overnightRange.contains(date)).toBe(false);
    });
  });

  describe("contains() - Regular Period (6h-22h)", () => {
    const regularRange = new TimeRange(6, 22);

    it("should return true at 06:00", () => {
      const date = new Date("2018-10-10T06:00:00-03:00");
      expect(regularRange.contains(date)).toBe(true);
    });

    it("should return true at 12:00", () => {
      const date = new Date("2018-10-10T12:00:00-03:00");
      expect(regularRange.contains(date)).toBe(true);
    });

    it("should return true at 21:59", () => {
      const date = new Date("2018-10-10T21:59:00-03:00");
      expect(regularRange.contains(date)).toBe(true);
    });

    it("should return false at 22:00", () => {
      const date = new Date("2018-10-10T22:00:00-03:00");
      expect(regularRange.contains(date)).toBe(false);
    });

    it("should return false at 05:59", () => {
      const date = new Date("2018-10-10T05:59:00-03:00");
      expect(regularRange.contains(date)).toBe(false);
    });
  });
});
