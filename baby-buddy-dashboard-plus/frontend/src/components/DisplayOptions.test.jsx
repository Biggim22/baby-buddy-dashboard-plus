import { it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Help, DisplayOptions, changeDisplay, DensityRoot } from "./DisplayOptions";
import { renamePanel, resolvePanel } from "./SidebarTitle";
import { CareSummary, compactDate } from "../tabs/OverviewTab";
import { api } from "../api";
afterEach(() => { act(() => changeDisplay({ help: "info", badge: false, density: "comfortable" })); vi.restoreAllMocks(); });
it("defaults to hidden badge and interactive help, supports all display modes", () => {
  render(<><DisplayOptions badgeOnly/><DisplayOptions/><DensityRoot/><Help>Details</Help></>);
  expect(screen.getByRole("checkbox")).not.toBeChecked();
  fireEvent.click(screen.getByRole("checkbox"));
  expect(JSON.parse(localStorage.getItem("bbd_device_display")).badge).toBe(true);
  expect(screen.getByText("Details")).not.toBeVisible();
  fireEvent.click(screen.getByRole("button"));
  expect(screen.getByText("Details")).toBeVisible();
  fireEvent.keyDown(screen.getByRole("button"), { key: "Escape" });
  expect(screen.getByText("Details")).not.toBeVisible();
  fireEvent.change(screen.getByLabelText("Explanations"), { target: { value: "always" } });
  expect(screen.getByText("Details")).toBeVisible();
  fireEvent.change(screen.getByLabelText("Explanations"), { target: { value: "hidden" } });
  expect(screen.queryByText("Details")).toBeNull();
  fireEvent.change(screen.getByLabelText("Information density"), { target: { value: "minimal" } });
  expect(document.documentElement.dataset.density).toBe("minimal");
});
const panel = { component_name: "app", config: { addon: "demo_baby-buddy-dashboard-plus" }, url_path: "demo" };
it("renames only the matched panel and checks reset by reading it back", async () => {
  let title = "Original";
  const ha = { user: { is_admin: true }, callWS: vi.fn(async msg => {
    if (msg.type === "get_panels") return { demo: { ...panel, title } };
    title = msg.title ?? "Baby Buddy Dashboard Plus";
  }) };
  await renamePanel(ha, "demo", "Diary");
  expect(ha.callWS).toHaveBeenCalledWith({ type: "frontend/update_panel", url_path: "demo", title: "Diary" });
  await renamePanel(ha, "demo", null);
  expect(title).toBe("Baby Buddy Dashboard Plus");
  await expect(renamePanel(ha, "other", "x")).rejects.toThrow();
  await expect(resolvePanel({ user: { is_admin: false } })).rejects.toThrow();
  await expect(resolvePanel({ ...ha, callWS: async () => ({ a: panel, b: panel }) })).rejects.toThrow();
});
it("does not claim success if HA returns the old title", async () => {
  const ha = { user: { is_admin: true }, callWS: async () => ({ demo: panel }) };
  await expect(renamePanel(ha, "demo", "Diary")).rejects.toThrow("verification");
});
it("renders only selected care types and links to history", async () => {
  vi.spyOn(api, "getCare").mockResolvedValue({ latest: [{ id: 1, care_type: "ear_care", time: new Date().toISOString() }] });
  const open = vi.fn();
  render(<CareSummary childId={1} settings={{ care_header_types: ["ear_care"] }} onOpen={open}/>);
  fireEvent.click(await screen.findByText("Ears cleaned"));
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText("Close"));
  fireEvent.click(screen.getByText(/→/));
  expect(open).toHaveBeenCalled();
});
it("keeps both years for cross-year sleep", () => {
  const result = compactDate("2025-12-31T23:00", "2026-01-01T04:00", x => x);
  expect(result).toMatch(/2025.*→.*2026/);
});
it("opens contextual help without triggering its containing disclosure click handler", () => {
  const toggle=vi.fn();
  render(<div onClick={toggle}><Help label="Calendar">Calendar explanation</Help></div>);
  fireEvent.click(screen.getByRole("button",{name:"Calendar"}));
  expect(screen.getByText("Calendar explanation")).toBeVisible();
  expect(toggle).not.toHaveBeenCalled();
});
