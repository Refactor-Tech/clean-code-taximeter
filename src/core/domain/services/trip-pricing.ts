import { FareFactory } from "@/core/domain/services/fare-factory";
import { Distance } from "@/core/domain/value-objects/distance";
import { TripInterval } from "@/core/domain/value-objects/trip-interval";

type LocalDateParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
};

const TIME_ZONE = "America/Sao_Paulo";
const TRANSITION_HOURS = [0, 6, 22];

function localDateParts(date: Date): LocalDateParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const value = (type: string): number =>
    Number(parts.find((part) => part.type === type)?.value);

  return {
    year: value("year"),
    month: value("month"),
    day: value("day"),
    hour: value("hour"),
  };
}

function instantAtLocalTime(
  year: number,
  month: number,
  day: number,
  hour: number
): Date {
  const localTimestamp = Date.UTC(year, month - 1, day, hour);
  const displayed = localDateParts(new Date(localTimestamp));
  const displayedTimestamp = Date.UTC(
    displayed.year,
    displayed.month - 1,
    displayed.day,
    displayed.hour
  );
  const offset = displayedTimestamp - localTimestamp;

  return new Date(localTimestamp - offset);
}

function tariffTransitionInstants(interval: TripInterval): Date[] {
  const start = localDateParts(interval.start);
  const end = localDateParts(interval.end);
  const firstDay = Date.UTC(start.year, start.month - 1, start.day - 1);
  const lastDay = Date.UTC(end.year, end.month - 1, end.day + 1);
  const transitions: Date[] = [];

  for (
    let day = firstDay;
    day <= lastDay;
    day += 24 * 60 * 60 * 1000
  ) {
    const date = new Date(day);
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const dayOfMonth = date.getUTCDate();

    for (const hour of TRANSITION_HOURS) {
      const transition = instantAtLocalTime(year, month, dayOfMonth, hour);
      if (
        transition.getTime() > interval.start.getTime() &&
        transition.getTime() < interval.end.getTime()
      ) {
        transitions.push(transition);
      }
    }
  }

  return transitions.sort((left, right) => left.getTime() - right.getTime());
}

function roundPrice(price: number): number {
  return Math.round((price + Number.EPSILON) * 100) / 100;
}

export class TripPricing {
  static calculate(interval: TripInterval, distance: Distance): number {
    const totalDuration = interval.end.getTime() - interval.start.getTime();
    const boundaries = [interval.start, ...tariffTransitionInstants(interval), interval.end];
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
