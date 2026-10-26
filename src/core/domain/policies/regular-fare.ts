import { Distance } from "@/core/domain/value-objects/distance";
import { FareStrategy } from "@/core/domain/policies/fare-strategy";
import { FareRate } from "@/core/domain/value-objects/fare-rate";

export class RegularFare implements FareStrategy {
  private readonly rate = new FareRate(2.1);

  calculate(distance: Distance): number {
    return this.rate.calculate(distance.value);
  }

  applies(date: Date): boolean {
    return true;
  }
}
