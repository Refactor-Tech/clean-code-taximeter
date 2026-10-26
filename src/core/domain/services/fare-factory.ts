import { FareStrategy } from "@/core/domain/policies/fare-strategy";
import { OvernightFare } from "@/core/domain/policies/overnight-fare";
import { RegularFare } from "@/core/domain/policies/regular-fare";
import { SundayFare } from "@/core/domain/policies/sunday-fare";
import { Distance } from "@/core/domain/value-objects/distance";

export class FareFactory {
  static fareStrategies: FareStrategy[] = [
    new RegularFare(),
    new SundayFare(),
    new OvernightFare(),
  ];

  static findStrategyForDate(date: Date, distance: Distance): FareStrategy {
    const applicableFares = this.fareStrategies.filter((fare) =>
      fare.applies(date)
    );

    return applicableFares.reduce((mostExpensive, fare) =>
      fare.calculate(distance) > mostExpensive.calculate(distance)
        ? fare
        : mostExpensive
    );
  }
}
