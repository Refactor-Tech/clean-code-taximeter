import { TemporalConditions } from "@/core/domain/services/temporal-conditions";

export class TimeRange {
  constructor(
    private readonly startHour: number,
    private readonly endHour: number
  ) {
    if (startHour < 0 || startHour > 23) {
      throw new Error("Start hour must be between 0 and 23");
    }
    if (endHour < 0 || endHour > 23) {
      throw new Error("End hour must be between 0 and 23");
    }
  }

  contains(date: Date): boolean {
    const hour = TemporalConditions.hourAt(date);
    if (this.startHour < this.endHour) {
      return hour >= this.startHour && hour < this.endHour;
    }
    return hour >= this.startHour || hour < this.endHour;
  }
}
