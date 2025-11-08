export class FareRate {
  constructor(private rate: number) {
    if (rate <= 0) throw new Error("Fare rate must be positive");
  }

  calculate(distance: number) {
    return this.rate * distance;
  }

  toString() {
    return `R${this.rate.toFixed(2)}/km`;
  }
}
