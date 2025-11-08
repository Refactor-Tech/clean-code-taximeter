import { describe, expect, it } from "vitest";
import { Taximeter } from "@/core/domain/entities/taximeter";
import { Distance } from "@/core/domain/value-objects/distance";

describe("Taximeter Integration Tests", () => {
  describe("Regular Fare Scenarios", () => {
    it("should calculate regular fare on Wednesday morning", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T10:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100); // 1000 * 2.1
    });

    it("should calculate regular fare on Saturday afternoon", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-06T15:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100);
    });

    it("should calculate regular fare at 21:59", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T21:59:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100);
    });

    it("should calculate regular fare at 06:00", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T06:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100);
    });
  });

  describe("Sunday Fare Scenarios", () => {
    it("should calculate Sunday fare on Sunday morning", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T10:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000); // 1000 * 3.0
    });

    it("should calculate Sunday fare on Sunday afternoon", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T15:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000);
    });

    it("should calculate Sunday fare at 06:00 on Sunday", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T06:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000);
    });

    it("should calculate Sunday fare at 21:59 on Sunday", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T21:59:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000);
    });
  });

  describe("Overnight Fare Scenarios", () => {
    it("should calculate overnight fare at 22:00", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T22:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900); // 1000 * 3.9
    });

    it("should calculate overnight fare at 23:00", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T23:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });

    it("should calculate overnight fare at midnight", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T00:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });

    it("should calculate overnight fare at 05:59", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T05:59:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });
  });

  describe("Priority: Overnight > Sunday", () => {
    it("should use overnight fare on Sunday at 23:00 (not Sunday fare)", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T23:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900); // Overnight has priority
    });

    it("should use overnight fare on Sunday at 00:00", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T00:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });

    it("should use overnight fare on Sunday at 05:59", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-07T05:59:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });
  });

  describe("Real World Scenarios", () => {
    it("should calculate small trip on regular hours", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T10:00:00"),
        new Distance(100)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(210); // 100 * 2.1
    });

    it("should calculate long trip overnight", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T23:00:00"),
        new Distance(5000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(19500); // 5000 * 3.9
    });

    it("should handle decimal distances", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T10:00:00"),
        new Distance(10.5)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(22.05); // 10.5 * 2.1
    });
  });

  describe("Edge Cases", () => {
    it("should calculate fare at exact transition time 22:00", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T22:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900); // Should be overnight
    });

    it("should calculate fare at exact transition time 06:00", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T06:00:00"),
        new Distance(1000)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100); // Should be regular
    });

    it("should handle minimum distance", () => {
      const taximeter = new Taximeter(
        new Date("2018-10-10T10:00:00"),
        new Distance(0.1)
      );
      const fare = taximeter.calculateTrip();
      expect(fare).toBeCloseTo(0.21, 2);
    });
  });
});
