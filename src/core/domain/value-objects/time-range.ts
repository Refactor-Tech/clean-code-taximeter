export class TimeRange {
  constructor(private startHour: number, private endHour: number) {}

  contains(date: Date): boolean {
    const hour = date.getHours();
    if (this.startHour < this.endHour) {
      return hour >= this.startHour && hour < this.endHour;
    }
    return hour >= this.startHour || hour < this.endHour;
  }
}
