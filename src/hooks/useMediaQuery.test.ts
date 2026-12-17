import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useMediaQuery } from "./useMediaQuery";

/** Minimal matchMedia stub: jsdom does not implement it. */
function stubMatchMedia(initialMatches: boolean) {
  const listeners = new Set<() => void>();
  const mql = {
    matches: initialMatches,
    addEventListener: (_event: string, listener: () => void) => {
      listeners.add(listener);
    },
    removeEventListener: (_event: string, listener: () => void) => {
      listeners.delete(listener);
    },
  };

  const matchMedia = vi.fn(() => mql);

  const setMatches = (matches: boolean) => {
    mql.matches = matches;
    listeners.forEach((listener) => listener());
  };

  vi.stubGlobal("matchMedia", matchMedia);

  return { matchMedia, setMatches, listeners };
}

describe("useMediaQuery", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns the current match state of the query", () => {
    const { matchMedia } = stubMatchMedia(true);

    const { result } = renderHook(() => useMediaQuery("(min-width: 1280px)"));

    expect(result.current).toBe(true);
    expect(matchMedia).toHaveBeenCalledWith("(min-width: 1280px)");
  });

  it("re-renders when the query starts matching", () => {
    const { setMatches } = stubMatchMedia(false);

    const { result } = renderHook(() => useMediaQuery("(min-width: 1280px)"));
    expect(result.current).toBe(false);

    act(() => setMatches(true));

    expect(result.current).toBe(true);
  });

  it("unsubscribes from the query on unmount", () => {
    const { listeners } = stubMatchMedia(true);

    const { unmount } = renderHook(() => useMediaQuery("(min-width: 1280px)"));
    expect(listeners.size).toBe(1);

    unmount();

    expect(listeners.size).toBe(0);
  });
});
