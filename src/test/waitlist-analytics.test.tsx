import { MantineProvider } from "@mantine/core";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { StartButton, WaitlistProvider } from "@/components/Waitlist";
import { theme } from "@/theme";

function renderWaitlist(buttonLocation: "header" | "hero" | "section" | "closing" | "mobile_menu" = "section") {
  const result = render(
    <MantineProvider theme={theme} forceColorScheme="dark">
      <WaitlistProvider>
        <StartButton buttonLocation={buttonLocation} />
      </WaitlistProvider>
    </MantineProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Start receiving" }));
  return result;
}

async function submitEmail(email = "person@example.com") {
  fireEvent.change(await screen.findByRole("textbox", { name: "Work email" }), {
    target: { value: email },
  });
  fireEvent.click(screen.getByRole("button", { name: "Join the waitlist" }));
}

function events(gtag: ReturnType<typeof vi.fn>, name: string) {
  return gtag.mock.calls.filter(([, eventName]) => eventName === name);
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete window.gtag;
  window.sessionStorage.clear();
  window.history.pushState({}, "", "/");
});

describe("Waitlist analytics", () => {
  it("fires waitlist_open with the button location and current path", () => {
    window.history.pushState({}, "", "/inventory?utm_source=header_test");
    const gtag = vi.fn();
    window.gtag = gtag;

    renderWaitlist("header");

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "waitlist_open", {
      button_location: "header",
      page_path: "/inventory",
    });
  });

  it("fires sign_up once with the existing method and path after Loops succeeds", async () => {
    window.history.pushState({}, "", "/receiving");
    const gtag = vi.fn();
    window.gtag = gtag;
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true }),
    }));

    renderWaitlist();
    await submitEmail();

    expect(await screen.findByText("You're on the list. We'll be in touch soon.")).toBeInTheDocument();
    expect(events(gtag, "sign_up")).toHaveLength(1);
    expect(gtag).toHaveBeenCalledWith("event", "sign_up", {
      method: "waitlist",
      page_path: "/receiving",
    });
    expect(events(gtag, "sign_up_error")).toHaveLength(0);
  });

  it("captures all UTM values once and sends them to Loops and sign_up", async () => {
    window.history.pushState({}, "", "/receiving?utm_source=newsletter&utm_medium=email&utm_campaign=launch&utm_content=hero_a&utm_term=receiving");
    const gtag = vi.fn();
    window.gtag = gtag;
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    renderWaitlist("hero");
    await submitEmail();
    expect(await screen.findByText("You're on the list. We'll be in touch soon.")).toBeInTheDocument();

    const expectedAttribution = {
      utmSource: "newsletter",
      utmMedium: "email",
      utmCampaign: "launch",
      utmContent: "hero_a",
      utmTerm: "receiving",
      landingPage: "/receiving",
    };
    expect(JSON.parse(window.sessionStorage.getItem("sanyya_attribution") ?? "{}")).toEqual(expectedAttribution);

    const request = fetchMock.mock.calls[0];
    expect(request).toBeDefined();
    const body = new URLSearchParams(String((request?.[1] as RequestInit).body));
    expect(body.get("email")).toBe("person@example.com");
    expect(body.get("userGroup")).toBe("website");
    expect(body.get("source")).toBe("/receiving");
    for (const [field, value] of Object.entries(expectedAttribution)) expect(body.get(field)).toBe(value);

    expect(gtag).toHaveBeenCalledWith("event", "sign_up", {
      method: "waitlist",
      page_path: "/receiving",
      ...expectedAttribution,
    });
  });

  it("does not overwrite attribution later in the same session", () => {
    const original = JSON.stringify({ utmSource: "first", landingPage: "/" });
    window.sessionStorage.setItem("sanyya_attribution", original);
    window.history.pushState({}, "", "/receiving?utm_source=second&utm_medium=email");

    render(
      <MantineProvider theme={theme} forceColorScheme="dark">
        <WaitlistProvider><span /></WaitlistProvider>
      </MantineProvider>,
    );

    expect(window.sessionStorage.getItem("sanyya_attribution")).toBe(original);
  });

  it("does not create attribution when the landing URL has no UTM parameters", () => {
    window.history.pushState({}, "", "/about");

    render(
      <MantineProvider theme={theme} forceColorScheme="dark">
        <WaitlistProvider><span /></WaitlistProvider>
      </MantineProvider>,
    );

    expect(window.sessionStorage.getItem("sanyya_attribution")).toBeNull();
  });

  it("fires invalid_email without calling Loops", async () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    renderWaitlist();
    await submitEmail("not-an-email");

    expect(await screen.findByText("Enter a valid work email.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(gtag).toHaveBeenCalledWith("event", "sign_up_error", { error_type: "invalid_email" });
    expect(events(gtag, "sign_up")).toHaveLength(0);
  });

  it("fires rate_limited when Loops returns 429", async () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({}),
    }));

    renderWaitlist();
    await submitEmail();

    expect(await screen.findByText("Too many tries. Wait a moment and try again.")).toBeInTheDocument();
    expect(gtag).toHaveBeenCalledWith("event", "sign_up_error", { error_type: "rate_limited" });
    expect(events(gtag, "sign_up")).toHaveLength(0);
  });

  it("fires network when the Loops request cannot complete", async () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

    renderWaitlist();
    await submitEmail();

    expect(await screen.findByText("Something went wrong. Try again in a minute.")).toBeInTheDocument();
    expect(gtag).toHaveBeenCalledWith("event", "sign_up_error", { error_type: "network" });
    expect(events(gtag, "sign_up")).toHaveLength(0);
  });

  it("fires server when Loops returns an unsuccessful response", async () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ success: false }),
    }));

    renderWaitlist();
    await submitEmail();

    expect(await screen.findByText("Something went wrong. Try again in a minute.")).toBeInTheDocument();
    expect(gtag).toHaveBeenCalledWith("event", "sign_up_error", { error_type: "server" });
    expect(events(gtag, "sign_up")).toHaveLength(0);
  });
});
