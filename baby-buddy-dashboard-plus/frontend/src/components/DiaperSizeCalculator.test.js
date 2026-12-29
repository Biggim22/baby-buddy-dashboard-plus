import { describe, expect, it } from "vitest";
import { calculateDiaperForecast, PAMPERS_RANGES } from "./DiaperSizeCalculator";

describe("diaper stock forecast", () => {
  it("returns ordered lower, expected and upper stock bounds", () => {
    const now = new Date();
    const weights = [0, 14, 28, 42].map((daysAgo, index) => ({ date: new Date(now.getTime() - daysAgo * 86400000).toISOString(), weight: 9.8 - index * 0.55 }));
    const changes = [];
    for (let day = 1; day <= 14; day += 1) {
      for (let item = 0; item < 6 + (day % 3); item += 1) changes.push({ time: new Date(now.getTime() - day * 86400000 + item * 3600000).toISOString() });
    }
    const result = calculateDiaperForecast({ weights, heights: [{ height: 70 }], bmis: [], changes, ranges: PAMPERS_RANGES, fit: "auto" });
    expect(result.enoughData).toBe(true);
    expect(result.lowerCount).toBeLessThanOrEqual(result.expectedCount);
    expect(result.expectedCount).toBeLessThanOrEqual(result.upperCount);
  });

  it("forecasts another weight-compatible size while keeping the recommendation", () => {
    const now = new Date();
    const weights = [0, 14, 28, 42].map((daysAgo, index) => ({ date: new Date(now.getTime() - daysAgo * 86400000).toISOString(), weight: 6.05 - index * 0.5 }));
    const changes = [];
    for (let day = 1; day <= 14; day += 1) {
      for (let item = 0; item < 7; item += 1) changes.push({ time: new Date(now.getTime() - day * 86400000 + item * 3600000).toISOString() });
    }
    const input = { weights, heights: [], bmis: [], changes, ranges: PAMPERS_RANGES, fit: "smaller" };
    const recommended = calculateDiaperForecast(input);
    const browsed = calculateDiaperForecast({ ...input, sizeLabel: "3" });
    const unknown = calculateDiaperForecast({ ...input, sizeLabel: "5" });

    expect(recommended.candidates.map((range) => range.label)).toEqual(["2", "3"]);
    expect(recommended.chosen.label).toBe("2");
    expect(browsed.chosen.label).toBe("3");
    expect(browsed.recommended.label).toBe("2");
    expect(browsed.expectedCount).toBeGreaterThan(recommended.expectedCount);
    expect(unknown.chosen.label).toBe("2");
  });

  const DAY = 86400000;
  const now = new Date();
  const ago = (days) => new Date(now.getTime() - days * DAY).toISOString();
  const steadyChanges = (perDay) => Array.from({ length: 28 }, (_, day) => Array.from({ length: perDay(day) }, () => ({ time: ago(day + 1) }))).flat();
  const base = { heights: [], bmis: [], changes: steadyChanges(() => 6), ranges: PAMPERS_RANGES, fit: "larger" };

  it("counts plateaus and losses when estimating the current gain", () => {
    const weights = [[0, 7.5], [14, 7.55], [28, 7.3], [42, 7.25], [56, 7.0]].map(([days, weight]) => ({ date: ago(days), weight }));
    const result = calculateDiaperForecast({ ...base, weights });
    expect(result.weightCount).toBe(5);
    // Least-squares slope of the synthetic points: 0.13 kg per 14 days.
    expect(result.growthRate * 14).toBeCloseTo(0.13, 5);
    expect(result.usesWho).toBe(false);
  });

  it("ignores rapid early growth outside the recent window", () => {
    const recent = [[0, 7.6], [20, 7.4], [40, 7.2]];
    const early = [[80, 6.4], [100, 5.6], [120, 4.8]];
    const toWeights = (points) => points.map(([days, weight]) => ({ date: ago(days), weight }));
    const result = calculateDiaperForecast({ ...base, weights: toWeights([...recent, ...early]) });
    expect(result.weightCount).toBe(3);
    expect(result.growthRate).toBeCloseTo(0.01, 5);
  });

  it("lets growth slow down along the WHO curve", () => {
    const weights = [[0, 7.6], [20, 7.4], [40, 7.2]].map(([days, weight]) => ({ date: ago(days), weight }));
    const linear = calculateDiaperForecast({ ...base, weights });
    const who = calculateDiaperForecast({ ...base, weights, birthDate: ago(200), childSex: "female" });
    expect(who.usesWho).toBe(true);
    expect(who.upperDays).toBeGreaterThan(linear.upperDays);
    expect(who.lowerDays).toBeLessThan(who.expectedDays);
    expect(who.expectedDays).toBeLessThan(who.upperDays);
  });

  it("does not treat single busy or quiet days as a long-term usage range", () => {
    const weights = [[0, 7.6], [20, 7.4], [40, 7.2]].map(([days, weight]) => ({ date: ago(days), weight }));
    const result = calculateDiaperForecast({ ...base, weights, changes: steadyChanges((day) => (day % 7 < 3 ? 4 : 8)) });
    expect(result.usageHigh - result.usageLow).toBeLessThan(0.6);
    expect(result.usageExpected).toBeGreaterThan(6);
    expect(result.usageExpected).toBeLessThan(6.6);
  });

  it("asks for more data when recent measurements show no growth and no reference exists", () => {
    const weights = [[0, 7.4], [20, 7.4], [40, 7.4]].map(([days, weight]) => ({ date: ago(days), weight }));
    expect(calculateDiaperForecast({ ...base, weights }).enoughData).toBe(false);
  });

  it("ends the forecast where the automatic recommendation moves to the next size", () => {
    const at = (weight) => calculateDiaperForecast({ ...base, fit: "auto", weights: [[0, weight], [20, weight - 0.2], [40, weight - 0.4]].map(([days, value]) => ({ date: ago(days), weight: value })) });
    const before = at(8.5);
    expect(before.recommended.label).toBe("3");
    expect(before.switchAt).toBe(9);
    expect(at(before.switchAt).recommended.label).toBe("4");
    expect(before.nextLabel).toBe("4");
  });

  it("expects the typical wear time and keeps the weight-based date as upper bound", () => {
    // Size 3 is recommended from 7 kg, reached 30 days ago; typical wear time 5.8 months.
    const weights = [[0, 7.2], [30, 7], [60, 6.8]].map(([days, weight]) => ({ date: ago(days), weight }));
    const result = calculateDiaperForecast({ ...base, fit: "auto", weights });
    expect(result.chosen.label).toBe("3");
    expect(result.expectedDays).toBeCloseTo(5.8 * 30.44 - 30, 0);
    expect(result.upperDays).toBeCloseTo(270, 0);
  });

  it("never expects a switch later than the weight allows, nor immediately for slow gainers", () => {
    const fast = [[0, 8.4], [20, 7.8], [40, 7.2]].map(([days, weight]) => ({ date: ago(days), weight }));
    const fastResult = calculateDiaperForecast({ ...base, fit: "auto", weights: fast });
    expect(fastResult.expectedDays).toBeCloseTo(fastResult.upperDays, 5);
    const slow = [[0, 8.0], [28, 7.9], [56, 7.8], [300, 7.0]].map(([days, weight]) => ({ date: ago(days), weight }));
    const slowResult = calculateDiaperForecast({ ...base, fit: "auto", weights: slow });
    expect(slowResult.expectedDays).toBeCloseTo(slowResult.upperDays / 2, 5);
  });

  const isoDay = (days) => new Date(now.getTime() - days * DAY).toLocaleDateString("sv-SE");
  const growing = [[0, 7.2], [30, 7], [60, 6.8]].map(([days, weight]) => ({ date: ago(days), weight }));

  it("counts the wear time from the recorded size change", () => {
    const result = calculateDiaperForecast({ ...base, fit: "auto", weights: growing, sizeLog: [{ label: "3", since: isoDay(10) }] });
    expect(result.worn.label).toBe("3");
    expect(Math.abs(result.expectedDays - (5.8 * 30.44 - 10))).toBeLessThan(1.5);
    const alternative = calculateDiaperForecast({ ...base, fit: "auto", weights: growing, sizeLabel: "3", sizeLog: [{ label: "2", since: isoDay(60) }] });
    expect(Math.abs(alternative.expectedDays - 5.8 * 30.44)).toBeLessThan(1.5);
  });

  it("shows the worn size even when weight suggests another one", () => {
    const result = calculateDiaperForecast({ ...base, fit: "auto", weights: growing, sizeLog: [{ label: "4", since: isoDay(3) }] });
    expect(result.chosen.label).toBe("4");
    expect(result.recommended.label).toBe("3");
    expect(result.options.map((range) => range.label)).toEqual(["2", "3", "4"]);
  });

  it("adjusts to earlier wear times, ignores repeats and future entries", () => {
    const start = 40 + 2.8 * 30.44 * 1.2;
    const sizeLog = [{ label: "3", since: isoDay(40) }, { label: "2", since: isoDay(start) }, { label: "3", since: isoDay(10) }, { label: "4", since: isoDay(-5) }];
    const result = calculateDiaperForecast({ ...base, fit: "auto", weights: growing, sizeLog });
    expect(result.worn.label).toBe("3");
    expect(result.wearFactor).toBeCloseTo(1.1, 1);
    expect(Math.abs(result.expectedDays - (5.8 * 30.44 * result.wearFactor - 40))).toBeLessThan(1.5);
  });
});
