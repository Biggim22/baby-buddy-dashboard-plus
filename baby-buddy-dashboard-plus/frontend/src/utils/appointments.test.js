import { describe, it, expect } from "vitest";
import { appointmentIsPast } from "./appointments";
describe("appointment visibility", () => {
  it("keeps local appointments for their whole day because no end time is recorded", () => {
    const appointment = { start_date:"2026-12-27", appointment_time:"09:45" };
    expect(appointmentIsPast(appointment, new Date(2026,11,27,23,59))).toBe(false);
    expect(appointmentIsPast(appointment, new Date(2026,11,28))).toBe(true);
  });
  it("uses explicit calendar ends, not start or reminder times", () => {
    const event = { start:"2026-12-27T09:00:00+01:00", end:"2026-12-27T11:00:00+01:00" };
    expect(appointmentIsPast(event,new Date("2026-12-27T10:59:59+01:00"))).toBe(false);
    expect(appointmentIsPast(event,new Date(event.end))).toBe(true);
  });
  it("handles all-day exclusive ends and unknown dates safely", () => {
    expect(appointmentIsPast({ start:"2026-12-27", end:"2026-12-28" },new Date(2026,11,27,23,59))).toBe(false);
    expect(appointmentIsPast({ start:"2026-12-27", end:"2026-12-28" },new Date(2026,11,28))).toBe(true);
    expect(appointmentIsPast({ start:"invalid" })).toBe(false);
  });
  it("uses local midnight across daylight-saving changes, not a fixed 24 hours", () => {
    const start=new Date(2026,2,29), after=new Date(2026,2,30);
    expect(appointmentIsPast({start_date:"2026-03-29"},new Date(+after-1))).toBe(false);
    expect(appointmentIsPast({start_date:"2026-03-29"},after)).toBe(true);
    expect(+after).toBeGreaterThan(+start);
  });
});
