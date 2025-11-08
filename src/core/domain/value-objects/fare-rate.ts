export class FareRate {
  constructor(private readonly rate: number) {
    if (!Number.isFinite(rate)) {
      throw new Error("Fare rate must be a valid number");
    }
    if (rate <= 0) {
      throw new Error("Fare rate must be positive");
    }
  }

  calculate(distance: number) {
    return this.rate * distance;
  }
}
