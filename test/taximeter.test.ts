import { describe, expect, it } from "vitest";
import { Taximeter } from "@/core/domain/taximeter";

describe("Taximeter Module", () => {
  it("should calculate normal fare", () => {
    const taximeter = new Taximeter(new Date("2018-10-10T10:00"), 1000);
    const fare = taximeter.calcTrip();
    expect(fare).toBe(2100);
  });

  it("should calculate sunday fare", () => {
    const taximeter = new Taximeter(new Date("2018-10-07T10:00"), 1000);
    const fare = taximeter.calcTrip();
    expect(fare).toBe(3000);
  });

  it("should calculate overnight fare", () => {
    const taximeter = new Taximeter(new Date("2018-10-07T23:00"), 1000);
    const fare = taximeter.calcTrip();
    expect(fare).toBe(3900);
  });

  it("should throw error for invalid date", () => {
    expect(() => new Taximeter("2018-10-07T10:00", 1000)).toThrow(
      "Invalid date"
    );
  });
});
