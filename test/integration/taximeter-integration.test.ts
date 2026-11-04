import { describe, expect, it } from "vitest";
import { Taximeter } from "@/core/domain/entities/taximeter";
import { Distance } from "@/core/domain/value-objects/distance";
import { TripInterval } from "@/core/domain/value-objects/trip-interval";

function tripAt(localStart: string, meters: number): Taximeter {
  const start = new Date(`${localStart}-03:00`);
  const end = new Date(start.getTime() + 1000);
  return new Taximeter(new TripInterval(start, end), new Distance(meters));
}

function tripBetween(
  localStart: string,
  localEnd: string,
  meters: number
): Taximeter {
  return new Taximeter(
    new TripInterval(
      new Date(`${localStart}-03:00`),
      new Date(`${localEnd}-03:00`)
    ),
    new Distance(meters)
  );
}

describe("Taximeter Integration Tests", () => {
  describe("Regular Fare Scenarios", () => {
    it("should calculate regular fare on Wednesday morning", () => {
      const taximeter = tripAt("2018-10-10T10:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100); // 1000 * 2.1
    });

    it("should calculate regular fare on Saturday afternoon", () => {
      const taximeter = tripAt("2018-10-06T15:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100);
    });

    it("should calculate regular fare at 21:59", () => {
      const taximeter = tripAt("2018-10-10T21:59:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100);
    });

    it("should calculate regular fare at 06:00", () => {
      const taximeter = tripAt("2018-10-10T06:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100);
    });
  });

  describe("Sunday Fare Scenarios", () => {
    it("should calculate Sunday fare on Sunday morning", () => {
      const taximeter = tripAt("2018-10-07T10:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000); // 1000 * 3.0
    });

    it("should calculate Sunday fare on Sunday afternoon", () => {
      const taximeter = tripAt("2018-10-07T15:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000);
    });

    it("should calculate Sunday fare at 06:00 on Sunday", () => {
      const taximeter = tripAt("2018-10-07T06:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000);
    });

    it("should calculate Sunday fare at 21:59 on Sunday", () => {
      const taximeter = tripAt("2018-10-07T21:59:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3000);
    });
  });

  describe("Overnight Fare Scenarios", () => {
    it("should calculate overnight fare at 22:00", () => {
      const taximeter = tripAt("2018-10-10T22:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900); // 1000 * 3.9
    });

    it("should calculate overnight fare at 23:00", () => {
      const taximeter = tripAt("2018-10-07T23:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });

    it("should calculate overnight fare at midnight", () => {
      const taximeter = tripAt("2018-10-10T00:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });

    it("should calculate overnight fare at 05:59", () => {
      const taximeter = tripAt("2018-10-10T05:59:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });
  });

  describe("Overlapping tariff conditions", () => {
    it("should use only the highest-priced fare on Sunday at 23:00", () => {
      const taximeter = tripAt("2018-10-07T23:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });

    it("should use only the highest-priced fare on Sunday at 00:00", () => {
      const taximeter = tripAt("2018-10-07T00:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });

    it("should use only the highest-priced fare on Sunday at 05:59", () => {
      const taximeter = tripAt("2018-10-07T05:59:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900);
    });
  });

  describe("Real World Scenarios", () => {
    it("should calculate small trip on regular hours", () => {
      const taximeter = tripAt("2018-10-10T10:00:00", 100);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(210); // 100 * 2.1
    });

    it("should calculate long trip overnight", () => {
      const taximeter = tripAt("2018-10-10T23:00:00", 5000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(19500); // 5000 * 3.9
    });

    it("should handle decimal distances", () => {
      const taximeter = tripAt("2018-10-10T10:00:00", 10.5);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(22.05); // 10.5 * 2.1
    });
  });

  describe("Edge Cases", () => {
    it("should calculate fare at exact transition time 22:00", () => {
      const taximeter = tripAt("2018-10-10T22:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(3900); // Should be overnight
    });

    it("should calculate fare at exact transition time 06:00", () => {
      const taximeter = tripAt("2018-10-10T06:00:00", 1000);
      const fare = taximeter.calculateTrip();
      expect(fare).toBe(2100); // Should be regular
    });

    it("should handle minimum distance", () => {
      const taximeter = tripAt("2018-10-10T10:00:00", 0.1);
      const fare = taximeter.calculateTrip();
      expect(fare).toBeCloseTo(0.21, 2);
    });
  });

  describe("Tariff transitions", () => {
    it("allocates distance proportionally when crossing 22:00", () => {
      const fare = tripBetween(
        "2018-10-10T21:00:00",
        "2018-10-10T23:00:00",
        1200
      ).calculateTrip();

      expect(fare).toBe(3600);
    });

    it("allocates distance proportionally when crossing 06:00", () => {
      expect(tripBetween("2018-10-10T05:00:00", "2018-10-10T07:00:00", 1200).calculateTrip()).toBe(3600);
    });

    it("uses historical São Paulo offsets across the end of daylight saving time", () => {
      const taximeter = new Taximeter(
        new TripInterval(new Date("2019-02-16T22:30:00-02:00"), new Date("2019-02-17T06:30:00-03:00")),
        new Distance(9000)
      );
      expect(taximeter.calculateTrip()).toBe(34650);
    });

    it("prices Saturday and Sunday segments in São Paulo time", () => {
      const fare = tripBetween(
        "2018-10-06T21:00:00",
        "2018-10-07T07:00:00",
        10000
      ).calculateTrip();

      expect(fare).toBe(36300);
    });

    it("prices a Saturday-to-Monday trip with each civil-day segment", () => {
      const fare = tripBetween(
        "2018-10-06T21:00:00",
        "2018-10-08T07:00:00",
        34000
      ).calculateTrip();

      expect(fare).toBe(114600);
    });

    it("rounds the summed segment price once with half-up behavior", () => {
      const fare = tripBetween(
        "2018-10-10T19:01:00",
        "2018-10-11T01:01:00",
        1
      ).calculateTrip();

      expect(fare).toBe(3.01);
    });
  });
});
