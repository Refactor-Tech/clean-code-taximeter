import { TemporalConditions } from "@/core/domain/services/temporal-conditions";
import { FareFactory } from "@/core/domain/services/fare-factory";
import { Distance } from "@/core/domain/value-objects/distance";
import { TripInterval } from "@/core/domain/value-objects/trip-interval";

function roundPrice(price: number): number {
  return Math.round((price + Number.EPSILON) * 100) / 100;
}

export class TripPricing {
  static calculate(interval: TripInterval, distance: Distance): number {
    const totalDuration = interval.end.getTime() - interval.start.getTime();
    const boundaries = [interval.start, ...TemporalConditions.transitions(interval), interval.end];
    let totalPrice = 0;

    for (let index = 0; index < boundaries.length - 1; index += 1) {
      const segmentStart = boundaries[index];
      const segmentEnd = boundaries[index + 1];
      const segmentDuration = segmentEnd.getTime() - segmentStart.getTime();
      const segmentDistance = new Distance(
        distance.value * (segmentDuration / totalDuration)
      );
      const fare = FareFactory.findStrategyForDate(segmentStart, segmentDistance);
      totalPrice += fare.calculate(segmentDistance);
    }

    return roundPrice(totalPrice);
  }
}
