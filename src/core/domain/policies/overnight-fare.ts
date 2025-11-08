import { FareRate } from "@/core/domain/value-objects/fare-rate";
import { TimeRange } from "@/core/domain/value-objects/time-range";
import { FareStrategy } from "./fare-strategy";

export class OvernightFare implements FareStrategy {
  private rate = new FareRate(3.9);
  private overnightPeriod = new TimeRange(22, 6);

  calculate(distance: number): number {
    return this.rate.calculate(distance);
  }

  applies(date: Date): boolean {
    return this.overnightPeriod.contains(date);
  }
}
