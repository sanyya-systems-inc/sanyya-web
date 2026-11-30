import { describe, expect, it } from "vitest";

import { Route as rootRoute } from "@/routes/__root";

type HeadResult = {
  scripts?: Array<{ src?: string; children?: string; async?: boolean }>;
};

// The root head() takes a router context argument it never reads, so the
// analytics assertion can call it with nothing.
const head = rootRoute.options.head as unknown as () => HeadResult;

describe("Google tag", () => {
  it("loads the gtag.js library for G-DL2MG6EQHT on every page", () => {
    const scripts = head().scripts ?? [];

    expect(
      scripts.some(
        (script) =>
          script.src === "https://www.googletagmanager.com/gtag/js?id=G-DL2MG6EQHT",
      ),
    ).toBe(true);
  });

  it("configures the same measurement id inline", () => {
    const scripts = head().scripts ?? [];

    expect(
      scripts.some((script) =>
        script.children?.includes("gtag('config', 'G-DL2MG6EQHT')"),
      ),
    ).toBe(true);
  });
});
