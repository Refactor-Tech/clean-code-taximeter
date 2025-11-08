import { isSunday } from "date-fns";
import { TimeRange } from "./value-objects/time-range";
import { FareRate } from "./value-objects/fare-rate";

export class Taximeter {
  private overnightRate: FareRate = new FareRate(3.9);
  private sundayRate: FareRate = new FareRate(3);
  private regularRate: FareRate = new FareRate(2.1);
  private overnightPeriod: TimeRange = new TimeRange(22, 6);

  constructor(readonly date: Date, readonly distance: number) {
    if (!(date instanceof Date)) {
      throw new Error("Invalid date");
    }
  }

  isOvernight() {
    return this.overnightPeriod.contains(this.date);
  }

  calcTrip() {
    if (this.isOvernight()) return this.overnightRate.calculate(this.distance);
    if (isSunday(this.date)) return this.sundayRate.calculate(this.distance);
    return this.regularRate.calculate(this.distance);
  }
}
