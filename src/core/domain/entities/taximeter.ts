import { FareFactory } from "../services/fare-factory";
import { Distance } from "../value-objects/distance";

export class Taximeter {
  constructor(
    private readonly date: Date,
    private readonly distance: Distance
  ) {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
      throw new Error("Invalid date");
    }
  }

  calculateTrip() {
    const fare = FareFactory.findStrategyForDate(this.date);
    return fare.calculate(this.distance);
  }
}
