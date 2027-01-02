import { beforeEach, afterEach, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import OverviewTab, { CareSummary } from "./OverviewTab";
import { api } from "../api";
import { setLanguage } from "../locales";
import { windowLabel } from "./AnalyticsTab";
vi.mock("../components/TaskPanel", () => ({ TaskOverview: () => null }));
const empty = { childId:1, feedings:[], weeklyFeedings:[], sleepEntries:[], weeklySleep:[], changes:[], tummyTimes:[], medications:[] };
beforeEach(() => {
  setLanguage("en");
  vi.spyOn(api, "bootstrapLocal").mockResolvedValue({});
  vi.spyOn(api, "getLocalSettings").mockResolvedValue({});
});
afterEach(() => vi.restoreAllMocks());
it("labels calendar days concisely while keeping times for rolling windows", () => {
  const start = new Date(2026,11,27), end = new Date(2026,11,28);
  expect(windowLabel(start,end,"de-DE","calendar")).toBe("So. 27.12.");
  expect(windowLabel(start,end,"de-DE","rolling")).toContain("00:00");
});
it("shows a running sleep timer instead of the previous completed sleep without opening an edit form", async () => {
  render(<OverviewTab {...empty} activeTimers={[{ id:1, name:"sleep", start:new Date(Date.now()-24*60000) }]}
    sleepEntries={[{ id:2, start:"2026-01-01T04:00", end:"2026-01-01T06:00", duration:"02:00:00" }]} />);
  const card = screen.getByText("Latest sleep").closest("button");
  expect(within(card).getAllByText(/ongoing/).length).toBeGreaterThan(0);
  expect(card).toHaveTextContent("24 min");
  expect(card).toBeDisabled();
  await screen.findByText("Latest sleep");
});
it("does not mistake another timer for running sleep", async () => {
  render(<OverviewTab {...empty} activeTimers={[{ id:1, name:"feeding", start:new Date() }]}
    sleepEntries={[{ id:2, start:"2026-01-01T04:00", end:"2026-01-01T06:00", duration:"02:00:00" }]} />);
  const card = screen.getByText("Latest sleep").closest("button");
  expect(card).not.toHaveTextContent("ongoing");
  expect(card).toHaveTextContent("2h 0min");
  await screen.findByText("Latest sleep");
});
it("a bath supplies the lower washing levels and each care row has a decorative icon", async () => {
  vi.spyOn(api, "getCare").mockResolvedValue({latest:[{id:1, care_type:"bath", time:new Date().toISOString()}]});
  render(<CareSummary childId={1} settings={{care_header_types:["bath","full_wash","quick_wash"]}} />);
  for (const label of ["Full bath / shower","Full-body wash","Quick wash"]) {
    const row=(await screen.findByText(label)).closest("button");
    expect(row).not.toBeDisabled();
    expect(row.querySelector('[aria-hidden="true"] svg')).not.toBeNull();
  }
});
it("updates start edits, save, discard and reload snapshots without showing stale ongoing sleep", async () => {
  const previous={id:2,start:"2026-01-01T04:00",end:"2026-01-01T06:00",duration:"02:00:00"};
  const start=new Date(Date.now()-10*60000);
  const {rerender,unmount}=render(<OverviewTab {...empty} sleepEntries={[previous]}/>);
  const card=()=>screen.getByText("Latest sleep").closest("button");
  expect(card()).not.toHaveTextContent("ongoing");
  rerender(<OverviewTab {...empty} sleepEntries={[previous]} activeTimers={[{id:7,name:"sleep",start}]}/>);
  expect(card()).toHaveTextContent("10 min");
  rerender(<OverviewTab {...empty} sleepEntries={[previous]} activeTimers={[{id:7,name:"sleep",start:new Date(+start-5*60000)}]}/>);
  expect(card()).toHaveTextContent("15 min");
  const saved={id:3,start:start.toISOString(),end:new Date().toISOString(),duration:"00:10:00"};
  rerender(<OverviewTab {...empty} sleepEntries={[saved,previous]}/>);
  expect(card()).not.toHaveTextContent("ongoing");
  expect(card()).toHaveTextContent("10 min");
  expect(card()).not.toBeDisabled();
  rerender(<OverviewTab {...empty} sleepEntries={[saved,previous]} activeTimers={[{id:8,name:"sleep",start}]}/>);
  expect(card()).toHaveTextContent("ongoing");
  rerender(<OverviewTab {...empty} sleepEntries={[saved,previous]}/>);
  expect(card()).not.toHaveTextContent("ongoing");
  unmount();
  render(<OverviewTab {...empty} sleepEntries={[saved]} activeTimers={[{id:9,name:"sleep",start}]}/>);
  expect(card()).toHaveTextContent("ongoing");
  await screen.findByText("Latest sleep");
});
