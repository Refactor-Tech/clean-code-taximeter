import { FareStrategy } from "./fare.interface";
import { OvernightFare } from "./overnight-fare";
import { RegularFare } from "./regular-fare";
import { SundayFare } from "./sunday-fare";

export class FareFactory {
  static fareStrategies: FareStrategy[] = [
    new OvernightFare(),
    new SundayFare(),
    new RegularFare(),
  ];

  static findStrategyForDate(date: Date): FareStrategy {
    const fare = this.fareStrategies.find((f) => f.applies(date));
    return fare ?? new RegularFare();
  }
}
