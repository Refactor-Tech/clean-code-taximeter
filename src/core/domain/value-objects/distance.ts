export class Distance {
  constructor(private readonly _value: number) {
    if (!Number.isFinite(_value)) {
      throw new Error("Distance must be a valid number");
    }
    if (_value <= 0) {
      throw new Error("Distance must be positive");
    }
  }

  get value(): number {
    return this._value;
  }
}
