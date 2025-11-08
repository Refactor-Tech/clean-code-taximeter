import { Distance } from "@/core/domain/value-objects/distance";

export interface FareStrategy {
  calculate(distance: Distance): number;
  applies(date: Date): boolean;
}
