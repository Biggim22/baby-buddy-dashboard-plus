import { it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TasksTab, { appointmentDate } from "./TaskPanel";
import { api } from "../api";
import { setLanguage } from "../locales";
afterEach(() => vi.restoreAllMocks());
it("formats local appointment dates without technical ISO notation", () => {
  expect(appointmentDate("2026-12-21","de-DE")).toBe("Mo. 21.12.2026");
});
it("hides past appointments without deleting them and allows showing them again", async () => {
  setLanguage("en");
  vi.spyOn(api,"bootstrapLocal").mockResolvedValue({});
  vi.spyOn(api,"getTasks").mockResolvedValue({results:[
    {id:1,title:"Old demo appointment",task_kind:"appointment",start_date:"2001-01-01"},
    {id:2,title:"Future demo appointment",task_kind:"appointment",start_date:"2099-01-01"},
    {id:3,title:"Regular task",task_kind:"task",start_date:"2001-01-01",display_after:"00:00"},
  ]});
  vi.spyOn(api,"getLocalSettings").mockResolvedValue({calendar_entities:[]});
  vi.spyOn(api,"getCalendarTargets").mockResolvedValue({calendars:[]});
  const remove=vi.spyOn(api,"deleteTask");
  render(<TasksTab childId={1}/>);
  await screen.findByText("Future demo appointment");
  expect(screen.queryByText("Old demo appointment")).toBeNull();
  expect(screen.getByText("Regular task")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("checkbox",{name:"Show past appointments"}));
  expect(screen.getByText("Old demo appointment")).toBeInTheDocument();
  expect(remove).not.toHaveBeenCalled();
});
