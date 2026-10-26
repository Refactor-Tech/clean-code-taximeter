import { Distance } from "../value-objects/distance";
import { TripInterval } from "../value-objects/trip-interval";
import { TripPricing } from "../services/trip-pricing";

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
    return TripPricing.calculate(this.interval, this.distance);
  }
}
