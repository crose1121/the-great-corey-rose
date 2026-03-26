import { renderHook, act } from "@testing-library/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

describe("useMediaQuery", () => {
  const listeners: Array<(event: { matches: boolean }) => void> = [];

  beforeEach(() => {
    listeners.length = 0;
    window.matchMedia = jest.fn().mockImplementation((query: string) => ({
      matches: query.includes("768") ? true : false,
      media: query,
      addEventListener: jest.fn((_event: string, listener: (event: { matches: boolean }) => void) => {
        listeners.push(listener);
      }),
      removeEventListener: jest.fn(),
    }));
  });

  it("returns initial match state", () => {
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(true);
  });

  it("returns false for non-matching query", () => {
    const { result } = renderHook(() => useMediaQuery("(min-width: 1200px)"));
    expect(result.current).toBe(false);
  });

  it("updates when media query changes", () => {
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(true);

    act(() => {
      listeners.forEach((listener) => listener({ matches: false }));
    });
    expect(result.current).toBe(false);
  });
});
