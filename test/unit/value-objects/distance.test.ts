import { describe, expect, it } from "vitest";
import { Distance } from "@/core/domain/value-objects/distance";

describe("Distance Value Object", () => {
  describe("Constructor", () => {
    it("should create valid distance", () => {
      const distance = new Distance(1000);
      expect(distance.value).toBe(1000);
    });

    it("should accept decimal values", () => {
      const distance = new Distance(10.5);
      expect(distance.value).toBe(10.5);
    });

    it("should throw error for negative distance", () => {
      expect(() => new Distance(-1)).toThrow("Distance must be positive");
    });

    it("should throw error for zero distance", () => {
      expect(() => new Distance(0)).toThrow("Distance must be positive");
    });

    it("should throw error for NaN", () => {
      expect(() => new Distance(NaN)).toThrow(
        "Distance must be a valid number"
      );
    });

    it("should throw error for Infinity", () => {
      expect(() => new Distance(Infinity)).toThrow(
        "Distance must be a valid number"
      );
    });
  });
});
