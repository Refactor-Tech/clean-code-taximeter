export interface FareStrategy {
  calculate(distance: number): number;
  applies(date: Date): boolean;
}
