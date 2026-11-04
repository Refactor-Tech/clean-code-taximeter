import { TripInterval } from "@/core/domain/value-objects/trip-interval";

const TIME_ZONE = "America/Sao_Paulo";
const NIGHT_START = 22;
const NIGHT_END = 6;
const DAY = 24 * 60 * 60 * 1000;
const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: TIME_ZONE,
  year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  weekday: "short",
});

function localParts(instant: Date) {
  const parts = formatter.formatToParts(instant);
  const value = (type: string) => parts.find((part) => part.type === type)!.value;
  return {
    year: Number(value("year")), month: Number(value("month")),
    day: Number(value("day")), hour: Number(value("hour")),
    minute: Number(value("minute")), second: Number(value("second")),
    weekday: value("weekday"),
  };
}

function offsetAt(timestamp: number): number {
  const wholeSecond = Math.floor(timestamp / 1000) * 1000;
  const local = localParts(new Date(wholeSecond));
  return Date.UTC(local.year, local.month - 1, local.day, local.hour, local.minute, local.second) - wholeSecond;
}

export class TemporalConditions {
  static hourAt(instant: Date): number {
    return localParts(instant).hour;
  }

  static isSunday(instant: Date): boolean {
    return localParts(instant).weekday === "Sun";
  }

  static isOvernight(instant: Date): boolean {
    const hour = this.hourAt(instant);
    return hour >= NIGHT_START || hour < NIGHT_END;
  }

  static transitions(interval: TripInterval): Date[] {
    const start = interval.start.getTime();
    const end = interval.end.getTime();
    const first = localParts(interval.start);
    const last = localParts(interval.end);
    const firstDay = Date.UTC(first.year, first.month - 1, first.day - 1);
    const lastDay = Date.UTC(last.year, last.month - 1, last.day + 1);
    const transitions = new Set<number>();
    const add = (time: number) => { if (time > start && time < end) transitions.add(time); };

    // Try offsets on both sides of each civil day: repeated local times can
    // correspond to two instants, while skipped local times correspond to none.
    for (let day = firstDay; day <= lastDay; day += DAY) {
      const offsets = new Set<number>();
      for (let sample = day - DAY; sample <= day + 2 * DAY; sample += 6 * 60 * 60 * 1000) {
        offsets.add(offsetAt(sample));
      }
      for (const hour of [0, NIGHT_END, NIGHT_START]) {
        const localTimestamp = day + hour * 60 * 60 * 1000;
        for (const offset of offsets) {
          const candidate = localTimestamp - offset;
          const local = localParts(new Date(candidate));
          if (Date.UTC(local.year, local.month - 1, local.day, local.hour, local.minute, local.second) === localTimestamp) add(candidate);
        }
      }
    }

    // A clock change can itself change the civil day or cross a tariff hour.
    const step = 6 * 60 * 60 * 1000;
    for (let left = start; left < end;) {
      const right = Math.min(left + step, end);
      const leftOffset = offsetAt(left);
      if (leftOffset !== offsetAt(right)) {
        let low = left, high = right;
        while (high - low > 1) {
          const middle = Math.floor((low + high) / 2);
          if (offsetAt(middle) === leftOffset) low = middle;
          else high = middle;
        }
        add(high);
      }
      left = right;
    }
    return [...transitions].sort((a, b) => a - b).map((time) => new Date(time));
  }
}
