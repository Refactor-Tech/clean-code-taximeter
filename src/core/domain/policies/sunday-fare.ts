import { FareStrategy } from "@/core/domain/policies/fare-strategy";
import { FareRate } from "@/core/domain/value-objects/fare-rate";
import { Distance } from "@/core/domain/value-objects/distance";

export class SundayFare implements FareStrategy {
  private readonly rate = new FareRate(3);

  calculate(distance: Distance): number {
    return this.rate.calculate(distance.value);
  }

  applies(date: Date): boolean {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo",
      weekday: "long",
    }).format(date) === "Sunday";
  }
}
