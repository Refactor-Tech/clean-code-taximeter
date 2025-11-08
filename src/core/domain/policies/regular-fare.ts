import { FareStrategy } from "./fare-strategy";
import { FareRate } from "@/core/domain/value-objects/fare-rate";

export class RegularFare implements FareStrategy {
  private rate = new FareRate(2.1);

  calculate(distance: number): number {
    return this.rate.calculate(distance);
  }

  applies(date: Date): boolean {
    return true;
  }
}
