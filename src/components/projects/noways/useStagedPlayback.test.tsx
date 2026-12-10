import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useStagedPlayback } from "./useStagedPlayback";

const motionPreference = vi.hoisted(() => ({ current: "full" }));

vi.mock("../../../context/MotionContext", () => ({
  useMotion: () => ({ motion: motionPreference.current }),
}));

const DURATIONS = [1000, 2000];
const start = () => renderHook(() => useStagedPlayback(DURATIONS));
const wait = (milliseconds: number) =>
  act(() => {
    vi.advanceTimersByTime(milliseconds);
  });

beforeEach(() => {
  vi.useFakeTimers();
  motionPreference.current = "full";
});
afterEach(() => vi.useRealTimers());

describe("useStagedPlayback", () => {
  it("plays each stage for its own time and stops on the last", () => {
    const { result } = start();
    expect(result.current.stage).toBe(1);
    wait(1000);
    expect(result.current.stage).toBe(2);
    wait(1999);
    expect(result.current.stage).toBe(2);
    wait(1);
    expect(result.current.stage).toBe(3);
    wait(60_000);
    expect(result.current.stage).toBe(3);
  });

  it("stops playing once the visitor picks a stage", () => {
    const { result } = start();
    act(() => result.current.goTo(2));
    wait(60_000);
    expect(result.current.stage).toBe(2);
  });

  it("plays from the start again on replay", () => {
    const { result } = start();
    act(() => result.current.goTo(3));
    act(() => result.current.replay());
    expect(result.current.stage).toBe(1);
    wait(1000);
    expect(result.current.stage).toBe(2);
  });

  it("goes straight to the end under reduced motion, replay included", () => {
    motionPreference.current = "reduced";
    const { result } = start();
    expect(result.current.stage).toBe(3);
    act(() => result.current.replay());
    expect(result.current.stage).toBe(3);
  });
});
