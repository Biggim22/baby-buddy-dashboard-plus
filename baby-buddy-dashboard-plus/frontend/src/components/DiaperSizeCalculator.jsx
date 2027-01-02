import { Help } from "./DisplayOptions";
import { useEffect, useMemo, useState } from "react";
import { api } from "../api";
import SectionCard from "./SectionCard";
import { Icons } from "./Icons";
import { colors } from "../utils/colors";
import { getLocale, useTranslation } from "../locales";
import { ageInWeeks, whoWeightCurve } from "../utils/growthStandards";

const PAMPERS_RANGES = [
  { label: "1", min: 2, max: 5 }, { label: "2", min: 4, max: 8 },
  { label: "3", min: 6, max: 10 }, { label: "4", min: 9, max: 14 },
  { label: "4+", min: 10, max: 15 }, { label: "5", min: 11, max: 16 },
  { label: "5+", min: 12, max: 17 }, { label: "6", min: 13, max: 18 },
  { label: "6+", min: 14, max: 19 }, { label: "7", min: 15, max: null },
  { label: "8", min: 17, max: null },
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
function quantile(values, q) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * q;
  const base = Math.floor(position);
  const rest = position - base;
  return sorted[base + 1] === undefined ? sorted[base] : sorted[base] + rest * (sorted[base + 1] - sorted[base]);
}
function dayKey(value) { return new Date(value).toLocaleDateString("sv-SE"); }
function forecastDate(days) {
  if (!Number.isFinite(days)) return "";
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + Math.max(0, Math.round(days)));
  return date.toLocaleDateString(getLocale(), { day: "2-digit", month: "2-digit", year: "numeric" });
}

const DAY_MS = 86400000;
const MAX_FORECAST_DAYS = 730;
const SWITCH_PROGRESS = 0.75;
// Typical wear time per size in months, as published by Pampers (size 1 includes newborn):
// https://www.pampers.com/baby/diapering/article/diaper-size-and-weight-chart
const TYPICAL_WEAR_MONTHS = { 1: 3.3, 2: 2.8, 3: 5.8, 4: 6.8, 5: 5.0, 6: 5.8 };
const DAYS_PER_MONTH = 30.44;

// Current gain in kg/day: a straight-line fit through the last eight weeks. Plateaus and
// losses count too; leaving them out would systematically overestimate growth. The window
// reaches further back until it holds three measurements spanning two weeks.
function recentGrowth(validWeights) {
  const latest = validWeights.at(-1);
  const age = (entry) => (latest.date - entry.date) / DAY_MS;
  let first = validWeights.findIndex((entry) => age(entry) <= 56);
  while (first > 0 && (validWeights.length - first < 3 || age(validWeights[first]) < 14)) first -= 1;
  const used = validWeights.slice(first);
  const span = age(used[0]);
  if (used.length < 3 || span < 14) return { count: used.length, span, rate: null };
  const meanAge = used.reduce((sum, entry) => sum + age(entry), 0) / used.length;
  const meanValue = used.reduce((sum, entry) => sum + entry.value, 0) / used.length;
  const covariance = used.reduce((sum, entry) => sum + (meanAge - age(entry)) * (entry.value - meanValue), 0);
  const variance = used.reduce((sum, entry) => sum + (age(entry) - meanAge) ** 2, 0);
  return { count: used.length, span, rate: covariance / variance };
}

// Days until the child reaches a target weight. With a WHO reference the child stays on its
// own percentile curve; otherwise the recent gain is continued in a straight line.
function growthForecast({ latest, growth, birthDate, childSex }) {
  if (growth.rate == null) return null;
  const week = birthDate ? ageInWeeks(birthDate, latest.date) : NaN;
  const curve = whoWeightCurve(childSex, week, latest.value);
  const elapsed = Math.max(0, (Date.now() - latest.date) / DAY_MS);
  if (curve) {
    return { who: true, daysTo: (target) => {
      for (let day = 0; day < MAX_FORECAST_DAYS; day += 1) if (curve(week + (elapsed + day) / 7) >= target) return day;
      return MAX_FORECAST_DAYS;
    } };
  }
  if (growth.rate <= 0) return null;
  return { who: false, daysTo: (target) => clamp((target - latest.value) / growth.rate - elapsed, 0, MAX_FORECAST_DAYS) };
}

const sameLabel = (a, b) => String(a) === String(b);

// Recorded size changes in chronological order; entries dated in the future are ignored.
function sortSizeLog(sizeLog) {
  return (Array.isArray(sizeLog) ? sizeLog : [])
    .filter((entry) => entry?.label && !Number.isNaN(Date.parse(entry.since)) && entry.since <= dayKey(new Date()))
    .sort((a, b) => a.since.localeCompare(b.since));
}

// Start of the current size; repeated entries of the same size do not restart it.
function sizeStart(log) {
  let index = log.length - 1;
  while (index > 0 && sameLabel(log[index - 1].label, log[index].label)) index -= 1;
  return Date.parse(log[index].since);
}

// How long this child wore earlier sizes compared with the typical time. One or two sizes
// say little about the next one, so the result is moved halfway back towards 1.
function personalWearFactor(entries) {
  const log = entries.filter((entry, index) => index === 0 || !sameLabel(entries[index - 1].label, entry.label));
  const ratios = log.slice(0, -1).flatMap((entry, index) => {
    const months = TYPICAL_WEAR_MONTHS[entry.label];
    const days = (Date.parse(log[index + 1].since) - Date.parse(entry.since)) / DAY_MS;
    return months ? [clamp(days / (months * DAYS_PER_MONTH), 0.5, 1.5)] : [];
  });
  if (!ratios.length) return 1;
  return (1 + ratios.reduce((sum, ratio) => sum + ratio, 0) / ratios.length) / 2;
}

// Days left of a size's typical wear time, counted from when the weight first reached the
// point where the calculator recommends that size (or from today if it has not yet). A
// recorded start date replaces that estimate.
function wearDaysLeft(label, startWeight, validWeights, { since = null, factor = 1 } = {}) {
  const months = TYPICAL_WEAR_MONTHS[label] * factor;
  if (!months) return null;
  if (since != null) return months * DAYS_PER_MONTH - (Date.now() - since) / DAY_MS;
  const index = validWeights.findIndex((entry) => entry.value >= startWeight);
  let start = Date.now();
  if (index === 0) start = validWeights[0].date.getTime();
  else if (index > 0) {
    const before = validWeights[index - 1];
    const after = validWeights[index];
    start = before.date.getTime() + ((startWeight - before.value) / (after.value - before.value)) * (after.date - before.date);
  }
  return months * DAYS_PER_MONTH - (Date.now() - start) / DAY_MS;
}

// Weight alone overestimates the wear time because families switch by fit and leaks. The
// weight-based date is therefore the upper bound; the expected date follows the typical wear
// time, but never less than half of the weight-based time so slow gainers do not drop to zero.
function wearForecast(weightDays, wearDays) {
  const expected = wearDays == null ? weightDays : Math.min(weightDays, Math.max(wearDays, weightDays / 2));
  return { lower: expected * 0.75, expected, upper: weightDays };
}

// Weight at which the next size takes over. "auto" uses the same threshold as the
// recommendation above, so the forecast ends exactly when the card starts to recommend the
// next size, not at the upper end of the manufacturer's range.
function switchWeight(range, next, fit) {
  if (range.max == null) return null;
  const min = Number(range.min);
  const max = Number(range.max);
  const nextMin = next ? Math.min(max, Math.max(min, Number(next.min))) : max;
  if (!next) return max;
  if (fit === "larger") return nextMin;
  if (fit === "smaller") return (nextMin + max) / 2;
  return Math.max(nextMin, min + SWITCH_PROGRESS * (max - min));
}

// Single busy or quiet days average out over a forecast of many weeks, so the range comes
// from whole-week averages instead of from individual days.
function diaperUsage(daily) {
  if (!daily.length) return { low: null, expected: null, high: null };
  const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
  const weeks = [];
  for (let end = daily.length; end >= 7; end -= 7) weeks.push(mean(daily.slice(end - 7, end)));
  const expected = mean(daily);
  if (weeks.length < 2) return { low: Math.min(expected, quantile(daily, 0.2)), expected, high: Math.max(expected, quantile(daily, 0.8)) };
  return { low: Math.min(expected, ...weeks), expected, high: Math.max(expected, ...weeks) };
}

function calculate({ weights, heights, bmis, changes, ranges, fit, sizeLabel = null, birthDate = null, childSex = null, sizeLog = [] }) {
  const validWeights = (weights || []).map((entry) => ({ value: Number(entry.weight), date: new Date(entry.date) })).filter((entry) => Number.isFinite(entry.value) && !Number.isNaN(entry.date.getTime())).sort((a, b) => a.date - b.date);
  if (!validWeights.length) return { reason: "weight" };
  const latest = validWeights.at(-1);
  const normalizedRanges = [...ranges].filter((range) => range?.label && range.min != null).sort((a, b) => Number(a.min) - Number(b.min) || Number(a.max ?? Infinity) - Number(b.max ?? Infinity));
  const candidates = normalizedRanges.filter((range) => latest.value >= Number(range.min || 0) && (range.max == null || latest.value <= Number(range.max)));
  if (!candidates.length) return { reason: "range", weight: latest.value };
  const log = sortSizeLog(sizeLog);
  const wornEntry = log.at(-1);
  const worn = wornEntry ? normalizedRanges.find((range) => sameLabel(range.label, wornEntry.label)) ?? null : null;

  const midpoint = (range) => range.max == null ? Number(range.min) + 3 : (Number(range.min) + Number(range.max)) / 2;
  let chosenIndex = candidates.reduce((best, range, index) => Math.abs(latest.value - midpoint(range)) < Math.abs(latest.value - midpoint(candidates[best])) ? index : best, 0);
  if (fit === "smaller") chosenIndex = Math.max(0, chosenIndex - 1);
  else if (fit === "larger") chosenIndex = Math.min(candidates.length - 1, chosenIndex + 1);
  else if (candidates.length > 1) {
    const finiteBmis = (bmis || []).map((entry) => Number(entry.bmi)).filter(Number.isFinite);
    const latestHeight = Number((heights || [])[0]?.height);
    const latestBmi = Number((bmis || [])[0]?.bmi) || (latestHeight > 0 ? latest.value / ((latestHeight / 100) ** 2) : null);
    const baselineBmi = quantile(finiteBmis, 0.5);
    const bodyTrend = latestBmi && baselineBmi ? latestBmi / baselineBmi : 1;
    const base = candidates[chosenIndex];
    const progress = base.max == null ? 0 : (latest.value - base.min) / Math.max(0.1, base.max - base.min);
    if (bodyTrend > 1.05 || progress >= SWITCH_PROGRESS) chosenIndex = Math.min(candidates.length - 1, chosenIndex + 1);
  }
  const recommended = candidates[chosenIndex];
  const options = normalizedRanges.filter((range) => range === worn || candidates.includes(range));
  const chosen = options.find((range) => sizeLabel != null && range.label === sizeLabel) || worn || recommended;

  const growth = recentGrowth(validWeights);
  const forecast = growthForecast({ latest, growth, birthDate, childSex });

  const yesterday = new Date(); yesterday.setHours(0, 0, 0, 0);
  const start = new Date(yesterday); start.setDate(start.getDate() - 28);
  const changeDates = (changes || []).map((entry) => new Date(entry.time)).filter((date) => !Number.isNaN(date.getTime()) && date < yesterday).sort((a, b) => a - b);
  const coverageStart = changeDates.length && changeDates[0] > start ? new Date(changeDates[0]) : new Date(start);
  coverageStart.setHours(0, 0, 0, 0);
  const counts = new Map();
  for (let cursor = new Date(coverageStart); cursor < yesterday; cursor.setDate(cursor.getDate() + 1)) counts.set(dayKey(cursor), 0);
  (changes || []).forEach((entry) => { const key = dayKey(entry.time); if (counts.has(key)) counts.set(key, counts.get(key) + 1); });
  const daily = [...counts.values()];
  const nonEmptyDays = daily.filter((value) => value > 0).length;
  const { low: usageLow, expected: usageExpected, high: usageHigh } = diaperUsage(daily);

  const rangeIndex = normalizedRanges.findIndex((range) => range === chosen);
  const next = normalizedRanges[rangeIndex + 1];
  const target = switchWeight(chosen, next, fit);
  const enoughData = forecast != null && nonEmptyDays >= 7 && target != null;
  const previous = normalizedRanges[rangeIndex - 1];
  const startWeight = previous ? switchWeight(previous, chosen, fit) ?? Number(chosen.min) : Number(chosen.min);
  // With a recorded size, any other size would only be started today.
  const since = !worn ? null : chosen === worn ? sizeStart(log) : Date.now();
  const wearFactor = personalWearFactor(log);
  const wear = enoughData ? wearForecast(forecast.daysTo(target), wearDaysLeft(chosen.label, startWeight, validWeights, { since, factor: wearFactor })) : null;
  const lowerDays = wear?.lower ?? null;
  const expectedDays = wear?.expected ?? null;
  const upperDays = wear?.upper ?? null;
  return {
    weight: latest.value, weightDate: latest.date, candidates, options, chosen, recommended, worn, wornSince: worn ? sizeStart(log) : null, wearFactor, next,
    weightCount: growth.count, growthRate: growth.rate, usesWho: forecast?.who === true, wearMonths: TYPICAL_WEAR_MONTHS[chosen.label] * wearFactor || null, daily, nonEmptyDays, switchAt: target, nextLabel: next?.label ?? null,
    usageLow, usageExpected, usageHigh,
    lowerDays, expectedDays, upperDays, enoughData,
    lowerCount: enoughData ? Math.max(0, Math.floor(lowerDays * usageLow)) : null,
    expectedCount: enoughData ? Math.max(0, Math.round(expectedDays * usageExpected)) : null,
    upperCount: enoughData ? Math.max(0, Math.ceil(upperDays * usageHigh)) : null,
  };
}

const showDate = (value) => new Date(value).toLocaleDateString(getLocale(), { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });

function DiaperSizeLog({ childId, ranges, result, log, onSaved }) {
  const t = useTranslation();
  const today = dayKey(new Date());
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState(result.recommended.label);
  const [since, setSince] = useState(today);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const save = async (next) => {
    setBusy(true); setError(false);
    try { onSaved(await api.updateLocalSettings(childId, { diaper_size_log: next })); }
    catch { setError(true); }
    finally { setBusy(false); }
  };
  const add = (event) => {
    event.preventDefault();
    if (!since || since > today) return;
    save([...log.filter((entry) => entry.since !== since), { label: String(label), since }].sort((a, b) => a.since.localeCompare(b.since)));
  };
  return <div className="diaper-size-log">
    <div className="diaper-size-log-head">
      <span>{result.worn ? t("plus.diaperCalculator.wornSince", { size: result.worn.label, date: showDate(result.wornSince) }) : t("plus.diaperCalculator.wornUnknown")}</span>
      <div className="contextual-help"><button type="button" className="diaper-back-button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t("plus.diaperCalculator.closeLog") : t("plus.diaperCalculator.recordSwitch")}</button><Help label={t("plus.diaperCalculator.recordSwitch")}>{t("plus.diaperCalculator.logHint")}</Help></div>
    </div>
    {open && <>
      <form className="diaper-size-log-form" onSubmit={add}>
        <label>{t("plus.diaperCalculator.size")}<select value={label} onChange={(event) => setLabel(event.target.value)}>{ranges.map((range) => <option key={range.label} value={range.label}>{range.label}</option>)}</select></label>
        <label>{t("plus.diaperCalculator.wornFrom")}<input type="date" required max={today} value={since} onChange={(event) => setSince(event.target.value)} /></label>
        <button type="submit" disabled={busy}>{t("plus.diaperCalculator.saveSwitch")}</button>
      </form>
      {error && <p className="form-hint" role="alert">{t("plus.diaperCalculator.saveSwitchError")}</p>}
      {log.length > 0 && <ul>{[...log].reverse().map((entry) => <li key={entry.since}><span>{t("plus.diaperCalculator.wornSince", { size: entry.label, date: showDate(entry.since) })}</span><button type="button" disabled={busy} aria-label={t("plus.diaperCalculator.removeSwitch", { size: entry.label, date: showDate(entry.since) })} onClick={() => save(log.filter((item) => item.since !== entry.since))}>×</button></li>)}</ul>}
    </>}
  </div>;
}

export default function DiaperSizeCalculator({ childId, weights, heights, bmis, changes, birthDate, childSex, style }) {
  const t = useTranslation();
  const [settings, setSettings] = useState(null);
  const [sizeLabel, setSizeLabel] = useState(null);
  useEffect(() => { setSizeLabel(null); if (childId) api.getLocalSettings(childId).then(setSettings).catch(() => setSettings(null)); }, [childId]);
  const ranges = settings?.diaper_size_profile === "custom" && Array.isArray(settings.diaper_size_ranges) && settings.diaper_size_ranges.length ? settings.diaper_size_ranges : PAMPERS_RANGES;
  const result = useMemo(() => calculate({ weights, heights, bmis, changes, ranges, fit: settings?.diaper_fit_preference || "auto", sizeLabel, birthDate, childSex, sizeLog: settings?.diaper_size_log }), [weights, heights, bmis, changes, ranges, settings?.diaper_fit_preference, sizeLabel, birthDate, childSex, settings?.diaper_size_log]);
  if (!settings || !(settings.analytics_diaper_calculator_enabled === true || String(settings.analytics_diaper_calculator_enabled).toLowerCase() === "true")) return null;
  const sizeIndex = result.options ? result.options.indexOf(result.chosen) : -1;
  const isRecommended = result.chosen === result.recommended;
  const isWorn = result.chosen != null && result.chosen === result.worn;
  const home = result.worn || result.recommended;
  const browse = (direction) => {
    const target = result.options[sizeIndex + direction];
    if (target) setSizeLabel(target === home ? null : target.label);
  };
  return <SectionCard help={!result.reason && <><p>{t("plus.diaperCalculator.fitNotice")}</p>{result.enoughData && <p>{result.nextLabel ? `${t("plus.diaperCalculator.projectionTarget", { size: result.nextLabel, weight: result.switchAt.toFixed(1) })} ` : ""}{t("plus.diaperCalculator.projection", { days: result.daily.length, weights: result.weightCount, rate: Math.round(result.growthRate * 1000), low: result.usageLow.toFixed(1), high: result.usageHigh.toFixed(1) })}{result.wearMonths ? ` ${t(result.wearFactor === 1 ? "plus.diaperCalculator.projectionWear" : "plus.diaperCalculator.projectionWearPersonal", { months: result.wearMonths.toFixed(1) })}` : ""}{result.usesWho ? ` ${t("plus.diaperCalculator.projectionWho")}` : ""}</p>}</>} title={t("plus.diaperCalculator.title")} icon={<Icons.Droplet />} color={colors.diaper} style={style}>
    {result.reason && <div className="empty-compact">{t(`plus.diaperCalculator.missing.${result.reason}`)}</div>}
    {!result.reason && <div className="diaper-calculator">
      <div className={`diaper-recommendation${result.chosen === home ? "" : " alternative"}`}>
        <span>{isWorn ? t("plus.diaperCalculator.wornNow") : isRecommended ? t("plus.diaperCalculator.recommended") : t("plus.diaperCalculator.alternative")}</span>
        <div className="diaper-size-switcher">
          {result.options.length > 1 && <button type="button" disabled={sizeIndex <= 0} onClick={() => browse(-1)} aria-label={t("plus.diaperCalculator.previousSize")} title={t("plus.diaperCalculator.previousSize")}>‹</button>}
          <strong aria-live="polite">{t("plus.diaperCalculator.sizeValue", { size: result.chosen.label })}</strong>
          {result.options.length > 1 && <button type="button" disabled={sizeIndex >= result.options.length - 1} onClick={() => browse(1)} aria-label={t("plus.diaperCalculator.nextSize")} title={t("plus.diaperCalculator.nextSize")}>›</button>}
        </div>
        <small>{result.weight.toFixed(2)} kg · {t("plus.diaperCalculator.fitsAlso", { sizes: result.candidates.map((item) => item.label).join(", ") })}</small>
        {isWorn && !isRecommended && <small>{t("plus.diaperCalculator.wornDiffers", { recommended: result.recommended.label })}</small>}
        {result.chosen !== home && <small>{t(result.worn ? "plus.diaperCalculator.alternativeWornHint" : "plus.diaperCalculator.alternativeHint", { size: result.chosen.label, recommended: result.recommended.label, worn: result.worn?.label })} <button type="button" className="diaper-back-button" onClick={() => setSizeLabel(null)}>{t(result.worn ? "plus.diaperCalculator.backToWorn" : "plus.diaperCalculator.backToRecommended")}</button></small>}
      </div>
      <DiaperSizeLog key={childId} childId={childId} ranges={ranges} result={result} log={Array.isArray(settings.diaper_size_log) ? settings.diaper_size_log : []} onSaved={(saved) => { setSettings(saved); setSizeLabel(null); }} />
      {result.enoughData ? <><div className="diaper-stock-range"><div><span>{t("plus.diaperCalculator.minimum")}</span><strong>{result.lowerCount}</strong><small>{forecastDate(result.lowerDays)}</small></div><div className="expected"><span>{t("plus.diaperCalculator.expected")}</span><strong>{result.expectedCount}</strong><small>{forecastDate(result.expectedDays)}</small></div><div><span>{t("plus.diaperCalculator.maximum")}</span><strong>{result.upperCount}</strong><small>{forecastDate(result.upperDays)}</small></div></div></> : <div className="diaper-data-warning">{t("plus.diaperCalculator.moreData", { days: result.nonEmptyDays, weights: result.weightCount })}</div>}
    </div>}
  </SectionCard>;
}

export { calculate as calculateDiaperForecast, PAMPERS_RANGES };
