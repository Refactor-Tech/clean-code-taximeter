import { FareRate } from "@/core/domain/value-objects/fare-rate";
import { TemporalConditions } from "@/core/domain/services/temporal-conditions";
import { FareStrategy } from "@/core/domain/policies/fare-strategy";
import { Distance } from "@/core/domain/value-objects/distance";

export class OvernightFare implements FareStrategy {
  private readonly rate = new FareRate(3.9);

  calculate(distance: Distance): number {
    return this.rate.calculate(distance.value);
  }

  applies(date: Date): boolean {
    return TemporalConditions.isOvernight(date);
  }
}
