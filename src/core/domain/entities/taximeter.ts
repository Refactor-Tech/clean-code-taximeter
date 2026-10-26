import { FareFactory } from "../services/fare-factory";
import { Distance } from "../value-objects/distance";
import { TripInterval } from "../value-objects/trip-interval";

export class Taximeter {
  constructor(
    private readonly interval: TripInterval,
    private readonly distance: Distance
  ) {
    if (!(interval instanceof TripInterval)) {
      throw new Error("Invalid trip interval");
    }
  }

  calculateTrip() {
    const fare = FareFactory.findStrategyForDate(this.interval.start, this.distance);
    return fare.calculate(this.distance);
  }
}
