// Local appointments have no end time: keep them for the whole appointment day.
// Calendar end values are exclusive, including YYYY-MM-DD all-day end dates.
function dateValue(value) {
  if (!value) return null;
  const text = String(value);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(text) ? new Date(text + "T00:00:00") : new Date(text);
  return Number.isFinite(+date) ? date : null;
}
export function appointmentIsPast(appointment, now = new Date()) {
  const end = dateValue(appointment.end);
  if (end) return +end <= +now;
  const start = dateValue(appointment.start_date || appointment.start);
  if (!start) return false; // Do not silently hide malformed or unknown dates.
  const nextDay = new Date(start);
  nextDay.setHours(0, 0, 0, 0);
  nextDay.setDate(nextDay.getDate() + 1);
  return +nextDay <= +now;
}
