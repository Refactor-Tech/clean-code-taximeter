import { describe, expect, it } from "vitest";
import { FareRate } from "@/core/domain/value-objects/fare-rate";

describe("FareRate Value Object", () => {
  describe("Constructor", () => {
    it("should create valid fare rate", () => {
      const rate = new FareRate(2.1);
      expect(rate.calculate(1000)).toBe(2100);
    });

    it("should throw error for negative rate", () => {
      expect(() => new FareRate(-1)).toThrow("Fare rate must be positive");
    });

    it("should throw error for zero rate", () => {
      expect(() => new FareRate(0)).toThrow("Fare rate must be positive");
    });

    it("should throw error for NaN", () => {
      expect(() => new FareRate(NaN)).toThrow(
        "Fare rate must be a valid number"
      );
    });

    it("should throw error for Infinity", () => {
      expect(() => new FareRate(Infinity)).toThrow(
        "Fare rate must be a valid number"
      );
    });
  });

  describe("calculate()", () => {
    it("should calculate fare correctly", () => {
      const rate = new FareRate(3.9);
      expect(rate.calculate(10)).toBe(39);
    });

    it("should handle decimal distances", () => {
      const rate = new FareRate(2.5);
      expect(rate.calculate(10.5)).toBe(26.25);
    });

    it("should handle large distances", () => {
      const rate = new FareRate(2.1);
      expect(rate.calculate(1000)).toBe(2100);
    });
  });
});
