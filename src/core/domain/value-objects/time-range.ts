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
    const hour = Number(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo",
      hour: "numeric",
      hourCycle: "h23",
    }).format(date));
    if (this.startHour < this.endHour) {
      return hour >= this.startHour && hour < this.endHour;
    }
    return hour >= this.startHour || hour < this.endHour;
  }
}
