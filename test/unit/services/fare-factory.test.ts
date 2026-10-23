import { describe, expect, it } from "vitest";
import { FareFactory } from "@/core/domain/services/fare-factory";
import { OvernightFare } from "@/core/domain/policies/overnight-fare";
import { SundayFare } from "@/core/domain/policies/sunday-fare";
import { RegularFare } from "@/core/domain/policies/regular-fare";

describe("FareFactory Service", () => {
  describe("findStrategyForDate()", () => {
    it("should return OvernightFare for 22:00", () => {
      const date = new Date("2018-10-10T22:00:00-03:00");
      const strategy = FareFactory.findStrategyForDate(date);
      expect(strategy).toBeInstanceOf(OvernightFare);
    });

    it("should return OvernightFare for 23:00", () => {
      const date = new Date("2018-10-10T23:00:00-03:00");
      const strategy = FareFactory.findStrategyForDate(date);
      expect(strategy).toBeInstanceOf(OvernightFare);
    });

    it("should return OvernightFare for 00:00", () => {
      const date = new Date("2018-10-10T00:00:00-03:00");
      const strategy = FareFactory.findStrategyForDate(date);
      expect(strategy).toBeInstanceOf(OvernightFare);
    });

    it("should return OvernightFare for 05:59", () => {
      const date = new Date("2018-10-10T05:59:00-03:00");
      const strategy = FareFactory.findStrategyForDate(date);
      expect(strategy).toBeInstanceOf(OvernightFare);
    });

    it("should return SundayFare for Sunday morning", () => {
      const date = new Date("2018-10-07T10:00:00-03:00"); // Sunday
      const strategy = FareFactory.findStrategyForDate(date);
      expect(strategy).toBeInstanceOf(SundayFare);
    });

    it("should return SundayFare for Sunday afternoon", () => {
      const date = new Date("2018-10-07T15:00:00-03:00"); // Sunday
      const strategy = FareFactory.findStrategyForDate(date);
      expect(strategy).toBeInstanceOf(SundayFare);
    });

    it("should return RegularFare for weekday morning", () => {
      const date = new Date("2018-10-10T10:00:00-03:00"); // Wednesday
      const strategy = FareFactory.findStrategyForDate(date);
      expect(strategy).toBeInstanceOf(RegularFare);
    });

    it("should return RegularFare for Saturday afternoon", () => {
      const date = new Date("2018-10-06T15:00:00-03:00"); // Saturday
      const strategy = FareFactory.findStrategyForDate(date);
      expect(strategy).toBeInstanceOf(RegularFare);
    });

    describe("Priority: Overnight > Sunday", () => {
      it("should prioritize OvernightFare over SundayFare at 23:00 on Sunday", () => {
        const date = new Date("2018-10-07T23:00:00-03:00"); // Sunday night
        const strategy = FareFactory.findStrategyForDate(date);
        expect(strategy).toBeInstanceOf(OvernightFare);
      });

      it("should prioritize OvernightFare over SundayFare at 00:00 on Sunday", () => {
        const date = new Date("2018-10-07T00:00:00-03:00"); // Sunday midnight
        const strategy = FareFactory.findStrategyForDate(date);
        expect(strategy).toBeInstanceOf(OvernightFare);
      });

      it("should prioritize OvernightFare over SundayFare at 05:00 on Sunday", () => {
        const date = new Date("2018-10-07T05:00:00-03:00"); // Sunday early morning
        const strategy = FareFactory.findStrategyForDate(date);
        expect(strategy).toBeInstanceOf(OvernightFare);
      });
    });

    describe("Edge Cases", () => {
      it("should return RegularFare at 06:00 (end of overnight)", () => {
        const date = new Date("2018-10-10T06:00:00-03:00");
        const strategy = FareFactory.findStrategyForDate(date);
        expect(strategy).toBeInstanceOf(RegularFare);
      });

      it("should return OvernightFare at 21:59:59", () => {
        const date = new Date("2018-10-10T21:59:59-03:00");
        const strategy = FareFactory.findStrategyForDate(date);
        expect(strategy).toBeInstanceOf(RegularFare);
      });

      it("should return SundayFare at 06:00 on Sunday (not overnight anymore)", () => {
        const date = new Date("2018-10-07T06:00:00-03:00"); // Sunday 6am
        const strategy = FareFactory.findStrategyForDate(date);
        expect(strategy).toBeInstanceOf(SundayFare);
      });
    });
  });
});
