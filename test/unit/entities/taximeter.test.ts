import { describe, expect, it } from "vitest";
import { Taximeter } from "@/core/domain/entities/taximeter";
import { Distance } from "@/core/domain/value-objects/distance";
import { TripInterval } from "@/core/domain/value-objects/trip-interval";

function tripAt(localStart: string, meters: number): Taximeter {
  const start = new Date(`${localStart}-03:00`);
  const end = new Date(start.getTime() + 1000);
  return new Taximeter(new TripInterval(start, end), new Distance(meters));
}

describe("Taximeter Entity", () => {
  describe("Constructor", () => {
    it("should create taximeter with valid parameters", () => {
      const taximeter = tripAt("2018-10-10T10:00:00", 1000);
      expect(taximeter.calculateTrip()).toBeGreaterThan(0);
    });

    it("should throw error for invalid date", () => {
      expect(
        () => tripAt("invalid", 1000)
      ).toThrow("Invalid trip start");
    });

    it("should throw error for negative distance", () => {
      expect(
        () =>
          tripAt("2018-10-10T10:00:00", -1000)
      ).toThrow("Distance must be positive");
    });

    it("should throw error for zero distance", () => {
      expect(
        () => tripAt("2018-10-10T10:00:00", 0)
      ).toThrow("Distance must be positive");
    });
  });

  describe("calculateTrip()", () => {
    it("should delegate calculation to strategy", () => {
      const taximeter = tripAt("2018-10-10T10:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100); // Regular fare: 1000 * 2.1
    });

    it("should use correct strategy for overnight", () => {
      const taximeter = tripAt("2018-10-10T23:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900); // Overnight fare: 1000 * 3.9
    });

    it("should use correct strategy for Sunday", () => {
      const taximeter = tripAt("2018-10-07T10:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000); // Sunday fare: 1000 * 3.0
    });
  });
});
