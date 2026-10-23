import { describe, expect, it } from "vitest";
import { Taximeter } from "@/core/domain/entities/taximeter";
import { Distance } from "@/core/domain/value-objects/distance";
import { TripInterval } from "@/core/domain/value-objects/trip-interval";

describe("preço da corrida pelo intervalo", () => {
  it("cobra a tarifa regular para toda a distância em um intervalo regular de São Paulo", () => {
    const interval = new TripInterval(
      new Date("2026-10-19T09:00:00Z"),
      new Date("2026-10-19T09:30:00Z"),
    );

    expect(new Taximeter(interval, new Distance(1000)).calculateTrip()).toBe(2100);
  });

  it("usa o calendário de São Paulo quando o instante é domingo em UTC", () => {
    const interval = new TripInterval(
      new Date("2026-10-18T00:00:00Z"),
      new Date("2026-10-18T00:30:00Z"),
    );

    expect(new Taximeter(interval, new Distance(1000)).calculateTrip()).toBe(2100);
  });

  it("rejeita início igual ou posterior ao fim", () => {
    const start = new Date("2026-10-19T12:00:00Z");
    expect(() => new TripInterval(start, start)).toThrow();
    expect(() => new TripInterval(start, new Date("2026-10-19T11:00:00Z"))).toThrow();
  });

  it("rejeita momentos inválidos e distâncias não positivas", () => {
    const end = new Date("2026-10-19T12:00:00Z");
    expect(() => new Taximeter(null as unknown as TripInterval, new Distance(1000))).toThrow();
    expect(() => new TripInterval(null as unknown as Date, end)).toThrow();
    expect(() => new TripInterval(end, null as unknown as Date)).toThrow();
    expect(() => new TripInterval(new Date("invalid"), end)).toThrow();
    expect(() => new TripInterval(end, new Date("invalid"))).toThrow();
    expect(() => new Distance(0)).toThrow();
    expect(() => new Distance(-1)).toThrow();
  });
});
