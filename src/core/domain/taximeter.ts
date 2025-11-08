import { OvernightFare } from "./overnight-fare";
import { SundayFare } from "./sunday-fare";
import { RegularFare } from "./regular-fare";
import { FareStrategy } from "./fare.interface";
import { FareFactory } from "./fare-factory";

export class Taximeter {
  private readonly fares: FareStrategy[] = [
    new OvernightFare(),
    new SundayFare(),
    new RegularFare(),
  ];

  constructor(readonly date: Date, readonly distance: number) {}

  calculateTrip() {
    const fare = FareFactory.findStrategyForDate(this.date);
    return fare.calculate(this.distance);
  }
}
