import { FareFactory } from "../services/fare-factory";
import { Distance } from "../value-objects/distance";

export class Taximeter {
  private readonly distance: Distance;

  constructor(readonly date: Date, distance: number) {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
      throw new Error("Invalid date");
    }
    this.distance = new Distance(distance);
  }

  calculateTrip() {
    const fare = FareFactory.findStrategyForDate(this.date);
    return fare.calculate(this.distance.value);
  }
}
