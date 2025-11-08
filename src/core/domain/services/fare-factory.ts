import { FareStrategy } from "@/core/domain/policies/fare-strategy";
import { OvernightFare } from "@/core/domain/policies/overnight-fare";
import { RegularFare } from "@/core/domain/policies/regular-fare";
import { SundayFare } from "@/core/domain/policies/sunday-fare";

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
