import { describe, expect, it } from "vitest";
import { FareFactory } from "@/core/domain/services/fare-factory";
import { Distance } from "@/core/domain/value-objects/distance";

const distance = new Distance(1000);

function calculateFareAt(localStart: string): number {
  const date = new Date(`${localStart}-03:00`);
  return FareFactory.findStrategyForDate(date, distance).calculate(distance);
}

describe("FareFactory Service", () => {
  it("selects the regular price for a weekday daytime segment", () => {
    expect(calculateFareAt("2018-10-10T10:00:00")).toBe(2100);
  });

  it("selects the Sunday price for a Sunday daytime segment", () => {
    expect(calculateFareAt("2018-10-07T10:00:00")).toBe(3000);
  });

  it("selects the overnight price for a weekday overnight segment", () => {
    expect(calculateFareAt("2018-10-10T23:00:00")).toBe(3900);
  });

  it("selects only the highest price when Sunday and overnight overlap", () => {
    expect(calculateFareAt("2018-10-07T23:00:00")).toBe(3900);
    expect(calculateFareAt("2018-10-07T05:00:00")).toBe(3900);
  });

  it("keeps the regular price as the base candidate at tariff boundaries", () => {
    expect(calculateFareAt("2018-10-10T06:00:00")).toBe(2100);
    expect(calculateFareAt("2018-10-10T21:59:59")).toBe(2100);
  });
});
