import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useTimers } from "./useTimers";
import { api } from "../api";
import { resetOutbox, sendOrQueue } from "../utils/outbox";

vi.mock("../api", () => ({ api: { createTimer: vi.fn(), updateTimer: vi.fn(), deleteTimer: vi.fn() } }));

const NO_TIMERS = [];

function offline() {
  const err = new Error("Failed to fetch");
  err.connection = true;
  return err;
}

beforeEach(() => {
  vi.clearAllMocks();
  resetOutbox();
  // The real API routes writes through the outbox; mimic that with a dead connection.
  api.createTimer.mockImplementation((data) =>
    sendOrQueue(() => Promise.reject(offline()), "timers/", { method: "POST", body: JSON.stringify(data) })
  );
});

describe("useTimers without a connection", () => {
  it("keeps a timer started offline across server refreshes", async () => {
    const { result, rerender } = renderHook(({ timers }) => useTimers(timers, 1), {
      initialProps: { timers: NO_TIMERS },
    });
    await act(() => result.current.startTimer("sleep"));
    expect(result.current.activeTimers).toHaveLength(1);
    expect(result.current.activeTimers[0]).toMatchObject({ name: "sleep", pending: true });

    rerender({ timers: [{ id: 3, name: "feeding", start: "2026-11-01T08:00:00Z" }] });
    await waitFor(() => expect(result.current.activeTimers.map((t) => t.name)).toEqual(["feeding", "sleep"]));
  });

  it("discards an offline timer without calling Baby Buddy", async () => {
    const { result } = renderHook(() => useTimers(NO_TIMERS, 1));
    await act(() => result.current.startTimer("tummy"));
    const id = result.current.activeTimers[0].id;
    await act(() => result.current.discardTimer(id));
    expect(api.deleteTimer).not.toHaveBeenCalled();
    await waitFor(() => expect(result.current.activeTimers).toHaveLength(0));
  });
  it("edits and stops a server sleep timer and restores a running timer after remount", async () => {
    api.updateTimer.mockResolvedValue({});
    const timers=[{id:51,name:"sleep",start:"2026-12-01T08:00:00Z"}];
    const {result,unmount}=renderHook(()=>useTimers(timers,1));
    await waitFor(()=>expect(result.current.activeTimers).toHaveLength(1));
    await act(()=>result.current.editTimer(51,"2026-12-01T07:45:00Z"));
    expect(api.updateTimer).toHaveBeenCalledWith(51,{start:"2026-12-01T07:45:00Z"});
    let stopped;
    await act(async()=>{stopped=await result.current.stopTimer(51);});
    expect(stopped.start.toISOString()).toBe("2026-12-01T07:45:00.000Z");
    expect(result.current.activeTimers).toHaveLength(0);
    unmount();
    const restored=renderHook(()=>useTimers(timers,1));
    await waitFor(()=>expect(restored.result.current.activeTimers[0]?.name).toBe("sleep"));
    api.deleteTimer.mockResolvedValue({});
    await act(()=>restored.result.current.discardTimer(51));
    expect(restored.result.current.activeTimers).toHaveLength(0);
  });
});
