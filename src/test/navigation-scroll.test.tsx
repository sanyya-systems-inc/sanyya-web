import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ScrollToTop } from "@/components/ScrollToTop";

const state = vi.hoisted(() => ({
  location: { pathname: "/", searchStr: "", hash: "" },
  subscriber: undefined as undefined | ((event: { action: { type: string } }) => void),
}));
const router = { navigate: vi.fn(), history: { subscribe: (callback: NonNullable<typeof state.subscriber>) => {
  state.subscriber = callback;
  return () => { state.subscriber = undefined; };
} } };
vi.mock("@tanstack/react-router", () => ({
  useRouter: () => router,
  useRouterState: () => state.location,
}));

afterEach(() => { cleanup(); vi.restoreAllMocks(); state.location = { pathname: "/", searchStr: "", hash: "" }; });

describe("navigation scroll", () => {
  it.each(["PUSH", "REPLACE"])("resets %s navigation instantly during the layout effect", (type) => {
    const scroll = vi.spyOn(window, "scrollTo");
    const view = render(<ScrollToTop />);
    act(() => { state.subscriber?.({ action: { type } }); state.location = { pathname: "/inventory", searchStr: "", hash: "" }; });
    view.rerender(<ScrollToTop />);
    expect(scroll).toHaveBeenCalledExactlyOnceWith({ top: 0, left: 0, behavior: "instant" });
  });

  it.each(["BACK", "FORWARD", "GO"])("leaves %s restoration to the router", (type) => {
    const scroll = vi.spyOn(window, "scrollTo");
    const view = render(<ScrollToTop />);
    act(() => { state.subscriber?.({ action: { type } }); state.location = { pathname: "/about", searchStr: "", hash: "" }; });
    view.rerender(<ScrollToTop />);
    expect(scroll).not.toHaveBeenCalled();
  });

  it("does not reset hash-only navigation", () => {
    const scroll = vi.spyOn(window, "scrollTo");
    const view = render(<ScrollToTop />);
    state.location = { pathname: "/", searchStr: "", hash: "start" };
    view.rerender(<ScrollToTop />);
    expect(scroll).not.toHaveBeenCalled();
  });

  it("smoothly scrolls only an explicit same-page anchor click", () => {
    const scroll = vi.fn();
    const view = render(<><ScrollToTop /><a href="#receipt">Receipt</a><div id="receipt" /></>);
    const target = view.container.querySelector("#receipt");
    if (!target) throw new Error("Missing target");
    target.scrollIntoView = scroll;
    act(() => view.getByRole("link", { name: "Receipt" }).click());
    expect(scroll).toHaveBeenCalledExactlyOnceWith({ behavior: "smooth" });
  });
});