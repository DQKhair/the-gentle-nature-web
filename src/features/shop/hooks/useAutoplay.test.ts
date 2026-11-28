import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAutoplay } from "./useAutoplay";

describe("useAutoplay", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("advances on every interval and wraps around", () => {
    const { result } = renderHook(() => useAutoplay(3, 1000));
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.index).toBe(1);
    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.index).toBe(0);
  });

  it("does not advance while paused", () => {
    const { result } = renderHook(() => useAutoplay(3, 1000, true));
    act(() => vi.advanceTimersByTime(5000));
    expect(result.current.index).toBe(0);
  });

  it("wraps when jumping before the first or after the last item", () => {
    const { result } = renderHook(() => useAutoplay(3, 1000, true));
    act(() => result.current.go(-1));
    expect(result.current.index).toBe(2);
    act(() => result.current.go(3));
    expect(result.current.index).toBe(0);
  });
});
