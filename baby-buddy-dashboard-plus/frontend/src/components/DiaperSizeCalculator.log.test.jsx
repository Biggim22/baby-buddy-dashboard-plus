import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "../api";
import DiaperSizeCalculator from "./DiaperSizeCalculator";

const day = (days) => new Date(Date.now() - days * 86400000).toLocaleDateString("sv-SE");
const weights = [[0, 7.2], [30, 7], [60, 6.8]].map(([days, weight]) => ({ date: day(days), weight }));
const settings = { analytics_diaper_calculator_enabled: "true", diaper_fit_preference: "auto", diaper_size_log: [{ label: "2", since: day(90) }] };

describe("diaper size log", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(api, "getLocalSettings").mockResolvedValue(settings);
  });

  it("saves a size change without dropping earlier ones", async () => {
    const update = vi.spyOn(api, "updateLocalSettings").mockImplementation(async (_, patch) => ({ ...settings, ...patch }));
    const { container } = render(<DiaperSizeCalculator childId={1} weights={weights} heights={[]} bmis={[]} changes={[]} />);
    await waitFor(() => expect(container.querySelector(".diaper-size-log-head button")).toBeTruthy());
    fireEvent.click(container.querySelector(".diaper-size-log-head button"));
    fireEvent.change(container.querySelector("select"), { target: { value: "3" } });
    fireEvent.change(container.querySelector("input[type=date]"), { target: { value: day(20) } });
    fireEvent.submit(container.querySelector("form"));
    await waitFor(() => expect(update).toHaveBeenCalledWith(1, { diaper_size_log: [{ label: "2", since: day(90) }, { label: "3", since: day(20) }] }));
    await waitFor(() => expect(container.querySelectorAll(".diaper-size-log li")).toHaveLength(2));
  });

  it("keeps the log and reports a failed save", async () => {
    vi.spyOn(api, "updateLocalSettings").mockRejectedValue(new Error("offline"));
    const { container } = render(<DiaperSizeCalculator childId={1} weights={weights} heights={[]} bmis={[]} changes={[]} />);
    await waitFor(() => expect(container.querySelector(".diaper-size-log-head button")).toBeTruthy());
    fireEvent.click(container.querySelector(".diaper-size-log-head button"));
    fireEvent.click(container.querySelector(".diaper-size-log li button"));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(container.querySelectorAll(".diaper-size-log li")).toHaveLength(1);
  });
});
