import { isSunday } from "date-fns";

export class Taximeter {
  OVERNIGHT_START = 22;
  OVERNIGHT_END = 6;
  OVERNIGHT_FARE = 3.9;
  SUNDAY_FARE = 3;
  REGULAR_FARE = 2.1;

  constructor(readonly date: Date, readonly distance: number) {
    if (!(date instanceof Date)) {
      throw new Error("Invalid date");
    }
  }

  isOvernight() {
    const hour = this.date.getHours();
    return hour >= this.OVERNIGHT_START || hour < this.OVERNIGHT_END;
  }

  calcTrip() {
    if (this.isOvernight()) return this.distance * this.OVERNIGHT_FARE;
    if (isSunday(this.date)) return this.distance * this.SUNDAY_FARE;
    return this.distance * this.REGULAR_FARE;
  }
}
