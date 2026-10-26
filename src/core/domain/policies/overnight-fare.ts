import { FareRate } from "@/core/domain/value-objects/fare-rate";
import { TimeRange } from "@/core/domain/value-objects/time-range";
import { FareStrategy } from "@/core/domain/policies/fare-strategy";
import { Distance } from "@/core/domain/value-objects/distance";

export class OvernightFare implements FareStrategy {
  private readonly rate = new FareRate(3.9);
  private readonly overnightPeriod = new TimeRange(22, 6);

  calculate(distance: Distance): number {
    return this.rate.calculate(distance.value);
  }

  applies(date: Date): boolean {
    return this.overnightPeriod.contains(date);
  }
}
