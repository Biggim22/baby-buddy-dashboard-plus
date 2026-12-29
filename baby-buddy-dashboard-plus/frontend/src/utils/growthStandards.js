import { WHO_GROWTH_DATA } from "../data/whoGrowthStandards";

const MS_PER_WEEK = 7 * 86400000;

export function ageInWeeks(birthDate, dateStr) {
  const birth = new Date(birthDate);
  const at = new Date(dateStr);
  return (at.getTime() - birth.getTime()) / MS_PER_WEEK;
}

export function hasWhoStandard(metric, sex) {
  return !!(sex && WHO_GROWTH_DATA[metric]?.[sex]);
}

/**
 * WHO band rows keyed by integer week, for chart underlay. Includes a few
 * weeks past the child's current age as a small lead-in buffer.
 */
export function buildWhoBandSeries(metric, sex, maxWeek) {
  const rows = WHO_GROWTH_DATA[metric]?.[sex];
  if (!rows) return [];
  const cutoff = Math.min(rows.length - 1, Math.ceil(maxWeek) + 4);
  return rows.slice(0, cutoff + 1).map(([week, p3, p15, p50, p85, p97]) => ({
    week,
    p3,
    p15,
    p50,
    p85,
    p97,
    // Recharts range-Area pattern: a 2-element [low, high] array renders the band
    // directly between those two values, unlike stacked Areas which always anchor at 0.
    outerRange: [p3, p97],
    innerRange: [p15, p85],
  }));
}

/** Child's own measurements re-plotted on an age-in-weeks x-axis instead of calendar date. */
export function toAgeWeekSeries(entries, valueKey, birthDate) {
  return entries
    .map((e) => ({
      week: ageInWeeks(birthDate, e.date),
      value: parseFloat(e[valueKey]),
      entry: e,
    }))
    .filter((d) => Number.isFinite(d.week) && d.week >= 0)
    .sort((a, b) => a.week - b.week);
}

// Recharts supplies a continuous cursor coordinate as `label`, while the WHO
// bands are discrete weekly reference rows. Always label the tooltip with the
// actual row/measurement that supplied its values; rounding the cursor can
// otherwise show “week 2” alongside the week-1 percentile values.
export function resolveWhoTooltipWeek(label, band, childPoint) {
  const week = band?.week ?? childPoint?.payload?.week ?? label;
  const numericWeek = Number(week);
  return Number.isFinite(numericWeek) ? Math.round(numericWeek) : null;
}

/**
 * Continue a child's own weight along the WHO curve it currently sits on: the position
 * between the neighbouring percentile bands is kept, so growth slows with age as in the
 * reference population. Outside P3/P97 the nearest band is scaled to the child's weight.
 * Returns weight(week), or null when no reference is available for this age or sex.
 */
export function whoWeightCurve(sex, week, weight) {
  const rows = WHO_GROWTH_DATA.weight[sex];
  if (!rows || !(week >= 0) || week > rows.length - 1 || !(weight > 0)) return null;
  const bandsAt = (at) => {
    const bounded = Math.max(0, Math.min(rows.length - 1, at));
    const low = Math.floor(bounded);
    const high = Math.min(rows.length - 1, low + 1);
    return rows[low].slice(1).map((value, i) => value + (bounded - low) * (rows[high][i + 1] - value));
  };
  const now = bandsAt(week);
  const last = now.length - 1;
  if (weight <= now[0]) return (at) => (bandsAt(at)[0] * weight) / now[0];
  if (weight >= now[last]) return (at) => (bandsAt(at)[last] * weight) / now[last];
  const upper = now.findIndex((value) => weight <= value);
  const share = (weight - now[upper - 1]) / (now[upper] - now[upper - 1]);
  return (at) => {
    const bands = bandsAt(at);
    return bands[upper - 1] + share * (bands[upper] - bands[upper - 1]);
  };
}
