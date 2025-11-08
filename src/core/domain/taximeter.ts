import { OvernightFare } from "./overnight-fare";
import { SundayFare } from "./sunday-fare";
import { RegularFare } from "./regular-fare";
import { FareStrategy } from "./fare-strategy";
import { FareFactory } from "./fare-factory";
import { Distance } from "./value-objects/distance";

export class Taximeter {
  private readonly fares: FareStrategy[] = [
    new OvernightFare(),
    new SundayFare(),
    new RegularFare(),
  ];

  private readonly distance: Distance;

  constructor(readonly date: Date, distance: number) {
    this.distance = new Distance(distance);
  }

  calculateTrip() {
    const fare = FareFactory.findStrategyForDate(this.date);
    return fare.calculate(this.distance.value);
  }
}
