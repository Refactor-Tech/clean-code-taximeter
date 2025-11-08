import { describe, expect, it } from "vitest";
import { calcTrip } from "../src/taximeter";

describe("Taximeter Module", () => {
  it("should calculate normal fare", () => {
    expect(calcTrip(new Date("2018-10-10T10:00"), 1000)).toBe(2100);
  });

  it("should calculate overnight fare", () => {
    expect(calcTrip(new Date("2018-10-07T23:00"), 1000)).toBe(3900);
  });

  it("should calculate sunday fare", () => {
    expect(calcTrip(new Date("2018-10-07T10:00"), 1000)).toBe(3000);
  });

  it("should return -1 for invalid date", () => {
    expect(calcTrip("2018-10-07T10:00", 1000)).toBe(-1);
  });
});
