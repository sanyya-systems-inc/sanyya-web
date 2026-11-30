import { MantineProvider } from "@mantine/core";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PinnedPhoneSteps, type PhoneStep } from "@/components/PinnedPhoneSteps";
import { ReceivingDemo } from "@/components/receiving/ReceivingDemo";

const mediaDescriptor = Object.getOwnPropertyDescriptor(window, "matchMedia");

function media(matches: (query: string) => boolean) {
  return (query: string) => ({
    matches: matches(query),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  });
}

function events(gtag: ReturnType<typeof vi.fn>, name: string) {
  return gtag.mock.calls.filter(([, eventName]) => eventName === name);
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("IntersectionObserver", class {
    constructor(private callback: IntersectionObserverCallback) {}
    observe(target: Element) { this.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], this as unknown as IntersectionObserver); }
    disconnect() {}
  });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  delete window.gtag;
  if (mediaDescriptor) Object.defineProperty(window, "matchMedia", mediaDescriptor);
});

describe("Demo analytics", () => {
  it("tracks Home taps and fires demo_complete once after autoplay reaches the last step", () => {
    Object.defineProperty(window, "matchMedia", { writable: true, value: media(() => false) });
    const gtag = vi.fn();
    window.gtag = gtag;
    render(<MantineProvider><ReceivingDemo steps={["snap", "read", "match", "received"]} size="hero" showCaptions={false} showTabs={false} /></MantineProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Read" }));
    expect(gtag).toHaveBeenCalledWith("event", "demo_step_view", { demo: "home", step: "read" });

    gtag.mockClear();
    act(() => vi.advanceTimersByTime(3000));
    expect(events(gtag, "demo_complete")).toEqual([["event", "demo_complete", { demo: "home" }]]);
    expect(events(gtag, "demo_step_view")).toHaveLength(0);

    act(() => vi.advanceTimersByTime(15000));
    expect(events(gtag, "demo_complete")).toHaveLength(1);
  });

  it("tracks Receiving taps without counting a tap on the last step as autoplay completion", () => {
    Object.defineProperty(window, "matchMedia", { writable: true, value: media((query) => query === "(max-width: 767px)") });
    const gtag = vi.fn();
    window.gtag = gtag;
    render(<MantineProvider><ReceivingDemo size="stage" mode="scroll" /></MantineProvider>);

    fireEvent.click(screen.getByRole("tab", { name: "05 / RECEIVED" }));
    expect(gtag).toHaveBeenCalledWith("event", "demo_step_view", { demo: "receiving", step: "received" });
    act(() => vi.advanceTimersByTime(20000));
    expect(events(gtag, "demo_complete")).toHaveLength(0);
  });

  it("fires Receiving demo_complete once when mobile autoplay reaches the last step", () => {
    Object.defineProperty(window, "matchMedia", { writable: true, value: media((query) => query === "(max-width: 767px)") });
    const gtag = vi.fn();
    window.gtag = gtag;
    render(<MantineProvider><ReceivingDemo size="stage" mode="scroll" /></MantineProvider>);

    act(() => vi.advanceTimersByTime(8000));
    expect(events(gtag, "demo_complete")).toEqual([["event", "demo_complete", { demo: "receiving" }]]);
    expect(events(gtag, "demo_step_view")).toHaveLength(0);

    act(() => vi.advanceTimersByTime(15000));
    expect(events(gtag, "demo_complete")).toHaveLength(1);
  });

  it("tracks desktop Receiving step taps without an autoplay completion event", () => {
    Object.defineProperty(window, "matchMedia", { writable: true, value: media(() => false) });
    const gtag = vi.fn();
    window.gtag = gtag;
    render(<MantineProvider><ReceivingDemo size="stage" mode="scroll" /></MantineProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Go to Read step" }));
    expect(gtag).toHaveBeenCalledWith("event", "demo_step_view", { demo: "receiving", step: "read" });
    act(() => vi.advanceTimersByTime(20000));
    expect(events(gtag, "demo_complete")).toHaveLength(0);
  });

  const dockSteps: PhoneStep[] = [
    { name: "Lines", h: "Check every line.", b: "Line details.", S: () => null },
    { name: "Put away", h: "Put it away.", b: "Choose a location.", S: () => null },
  ];

  it("tracks Receiving dock mobile tab taps", () => {
    Object.defineProperty(window, "matchMedia", { writable: true, value: media((query) => query === "(max-width: 61.99em)" || query === "(max-width: 47.99em)") });
    const gtag = vi.fn();
    window.gtag = gtag;
    render(<MantineProvider><PinnedPhoneSteps steps={dockSteps} mobileTabs analyticsDemo="receiving_dock" /></MantineProvider>);

    fireEvent.click(screen.getByRole("tab", { name: "Put away" }));
    expect(gtag).toHaveBeenCalledWith("event", "demo_step_view", { demo: "receiving_dock", step: "put_away" });
  });

  it("tracks Receiving dock desktop step-list taps", () => {
    Object.defineProperty(window, "matchMedia", { writable: true, value: media(() => false) });
    const gtag = vi.fn();
    window.gtag = gtag;
    render(<MantineProvider><PinnedPhoneSteps steps={dockSteps} mobileTabs analyticsDemo="receiving_dock" /></MantineProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Put away" }));
    expect(gtag).toHaveBeenCalledWith("event", "demo_step_view", { demo: "receiving_dock", step: "put_away" });
  });
});
