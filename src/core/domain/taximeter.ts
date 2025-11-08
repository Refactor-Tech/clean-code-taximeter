import { OvernightFare } from "./overnight-fare";
import { SundayFare } from "./sunday-fare";
import { RegularFare } from "./regular-fare";
import { FareStrategy } from "./fare.interface";

export class Taximeter {
  private readonly fares: FareStrategy[] = [
    new OvernightFare(),
    new SundayFare(),
    new RegularFare(),
  ];

  constructor(readonly date: Date, readonly distance: number) {}

  calcTrip() {
    const fare = this.fares.find((fare) => fare.applies(this.date));
    if (!fare) {
      throw new Error("No applicable fare found");
    }
    return fare.calculate(this.distance);
  }
}
