import { TripPricing } from "@/core/domain/services/trip-pricing";
import { Distance } from "@/core/domain/value-objects/distance";
import { TripInterval } from "@/core/domain/value-objects/trip-interval";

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
