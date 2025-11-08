export class FareRate {
  constructor(private rate: number) {}

  calculate(distance: number) {
    return this.rate * distance;
  }
}
