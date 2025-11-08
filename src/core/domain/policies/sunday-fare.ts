import { isSunday } from "date-fns/isSunday";
import { FareStrategy } from "./fare-strategy";
import { FareRate } from "@/core/domain/value-objects/fare-rate";
import { Distance } from "@/core/domain/value-objects/distance";

export class SundayFare implements FareStrategy {
  private readonly rate = new FareRate(3);

  calculate(distance: Distance): number {
    return this.rate.calculate(distance.value);
  }

  applies(date: Date): boolean {
    return isSunday(date);
  }
}
