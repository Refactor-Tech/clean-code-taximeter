import { describe, expect, it } from "vitest";
import { Taximeter } from "@/core/domain/entities/taximeter";
import { Distance } from "@/core/domain/value-objects/distance";

describe("Taximeter Entity", () => {
  describe("Constructor", () => {
    it("should create taximeter with valid parameters", () => {
      const date = new Date("2018-10-10T10:00:00");
      const taximeter = new Taximeter(date, new Distance(1000));
      expect(taximeter.calculateTrip()).toBeGreaterThan(0);
    });

    it("should throw error for invalid date", () => {
      expect(
        () => new Taximeter(new Date("invalid"), new Distance(1000))
      ).toThrow("Invalid date");
    });

    it("should throw error for negative distance", () => {
      expect(
        () =>
          new Taximeter(new Date("2018-10-10T10:00:00"), new Distance(-1000))
      ).toThrow("Distance must be positive");
    });

    it("should throw error for zero distance", () => {
      expect(
        () => new Taximeter(new Date("2018-10-10T10:00:00"), new Distance(0))
      ).toThrow("Distance must be positive");
    });
  });

  describe("calculateTrip()", () => {
    it("should delegate calculation to strategy", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T10:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100); // Regular fare: 1000 * 2.1
    });

    it("should use correct strategy for overnight", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T23:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900); // Overnight fare: 1000 * 3.9
    });

    it("should use correct strategy for Sunday", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T10:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000); // Sunday fare: 1000 * 3.0
    });
  });
});
