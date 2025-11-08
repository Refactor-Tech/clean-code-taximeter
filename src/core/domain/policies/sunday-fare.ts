import { isSunday } from "date-fns/isSunday";
import { FareStrategy } from "./fare-strategy";
import { FareRate } from "@/core/domain/value-objects/fare-rate";

export class SundayFare implements FareStrategy {
  private rate = new FareRate(3);

  calculate(distance: number): number {
    return this.rate.calculate(distance);
  }

  applies(date: Date): boolean {
    return isSunday(date);
  }
}
