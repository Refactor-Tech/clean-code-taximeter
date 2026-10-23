export class TripInterval {
  private readonly startTime: number;
  private readonly endTime: number;

  constructor(
    start: Date,
    end: Date,
  ) {
    if (!(start instanceof Date) || !Number.isFinite(start.getTime())) {
      throw new Error("Invalid trip start");
    }
    if (!(end instanceof Date) || !Number.isFinite(end.getTime())) {
      throw new Error("Invalid trip end");
    }
    if (start.getTime() >= end.getTime()) {
      throw new Error("Trip start must precede end");
    }
    this.startTime = start.getTime();
    this.endTime = end.getTime();
  }

  get start(): Date {
    return new Date(this.startTime);
  }

  get end(): Date {
    return new Date(this.endTime);
  }
}
