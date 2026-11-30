import { MantineProvider } from "@mantine/core";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MobilePhoneDemo, ReceivingDemo } from "@/components/receiving/ReceivingDemo";

const views = Array.from({ length: 5 }, (_, i) => ({
  name: `Step ${i + 1}`, title: `Caption ${i + 1}`, body: "Example receipt.", render: () => null,
}));

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("IntersectionObserver", class {
    constructor(private callback: IntersectionObserverCallback) {}
    observe(target: Element) { this.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], this as unknown as IntersectionObserver); }
    disconnect() {}
  });
});

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("Mobile hero autoplay", () => {
  it("advances each of five steps every 4000ms and loops", () => {
    render(<MantineProvider><MobilePhoneDemo views={views} label="Demo steps" /></MantineProvider>);
    const tabs = screen.getAllByRole("tab");
    for (let i = 0; i < 5; i++) {
      expect(tabs[i]).toHaveAttribute("aria-selected", "true");
      act(() => vi.advanceTimersByTime(3950));
      expect(tabs[i]).toHaveAttribute("aria-selected", "true");
      act(() => vi.advanceTimersByTime(50));
      expect(tabs[(i + 1) % 5]).toHaveAttribute("aria-selected", "true");
    }
  });

  it("jumps to a tapped step and pauses autoplay until the phone is tapped", () => {
    render(<MantineProvider><MobilePhoneDemo views={views} label="Demo steps" /></MantineProvider>);
    const tabs = screen.getAllByRole("tab");
    act(() => vi.advanceTimersByTime(2000));
    fireEvent.click(screen.getByRole("tab", { name: "Step 4" }));
    act(() => vi.advanceTimersByTime(8000));
    expect(tabs[3]).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("button", { name: "Resume phone demo" }));
    act(() => vi.advanceTimersByTime(3950));
    expect(tabs[3]).toHaveAttribute("aria-selected", "true");
    act(() => vi.advanceTimersByTime(50));
    expect(tabs[4]).toHaveAttribute("aria-selected", "true");
  });

  it("toggles pause and resumes the remaining time of the current step", () => {
    render(<MantineProvider><MobilePhoneDemo views={views} label="Demo steps" /></MantineProvider>);
    const tabs = screen.getAllByRole("tab");
    act(() => vi.advanceTimersByTime(1500));
    fireEvent.click(screen.getByRole("button", { name: "Pause phone demo" }));
    act(() => vi.advanceTimersByTime(8000));
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("button", { name: "Resume phone demo" }));
    act(() => vi.advanceTimersByTime(2450));
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    act(() => vi.advanceTimersByTime(50));
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
  });
});

const RECEIVING_MS = [2000, 2000, 2000, 2000, 3500];
const mediaDescriptor = Object.getOwnPropertyDescriptor(window, "matchMedia");

/** Only the mobile breakpoint matches, so reduced motion stays off. */
function mobileMedia(query: string) {
  return {
    matches: query === "(max-width: 767px)",
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  };
}

describe("Receiving mobile hero step durations", () => {
  beforeEach(() => {
    Object.defineProperty(window, "matchMedia", { writable: true, value: mobileMedia });
  });

  afterEach(() => {
    if (mediaDescriptor) Object.defineProperty(window, "matchMedia", mediaDescriptor);
  });

  it("holds each step for its own duration and the last one for 3.5s", () => {
    render(<MantineProvider><ReceivingDemo size="stage" mode="scroll" /></MantineProvider>);
    const tabs = screen.getAllByRole("tab");
    const root = screen.getByRole("tablist").parentElement as HTMLElement;
    expect(tabs).toHaveLength(5);
    expect(root.getAttribute("style")).toMatch(/--sy-demo-step-duration:\s*2000ms/);
    expect(root.getAttribute("style")).toMatch(/--sy-demo-anim-scale:\s*0\.5/);
    for (let i = 0; i < 4; i++) {
      const ms = RECEIVING_MS[i];
      expect(ms).toBeDefined();
      expect(tabs[i]).toHaveAttribute("aria-selected", "true");
      act(() => vi.advanceTimersByTime((ms ?? 0) - 50));
      expect(tabs[i]).toHaveAttribute("aria-selected", "true");
      act(() => vi.advanceTimersByTime(50));
      expect(tabs[i + 1]).toHaveAttribute("aria-selected", "true");
    }
    expect(root.getAttribute("style")).toMatch(/--sy-demo-step-duration:\s*3500ms/);
    expect(root.getAttribute("style")).toMatch(/--sy-demo-anim-scale:\s*0\.875/);
    act(() => vi.advanceTimersByTime(3450));
    expect(tabs[4]).toHaveAttribute("aria-selected", "true");
    act(() => vi.advanceTimersByTime(50));
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(root.getAttribute("style")).toMatch(/--sy-demo-step-duration:\s*2000ms/);
  });
});