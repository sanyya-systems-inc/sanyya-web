import { QueryClient } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";

beforeAll(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});

async function renderPage(path: string) {
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  const result = render(<RouterProvider router={router} />);
  await screen.findByRole("heading", { level: 1 });
  return result.container;
}

afterEach(cleanup);

describe("Page semantics", () => {
  it.each([
    "/",
    "/receiving",
    "/inventory",
    "/ordering",
    "/about",
    "/legal/terms",
    "/legal/privacy",
    "/terms",
    "/privacy",
    "/product",
    "/not-a-page",
  ])("has exactly one h1 on %s", async (path) => {
    const container = await renderPage(path);

    expect(container.querySelectorAll("h1")).toHaveLength(1);
  });

  it("uses h2 for section headlines and h3 for card titles", async () => {
    await renderPage("/");

    expect(screen.getByRole("heading", {
      level: 2,
      name: "Check it in once. Everyone gets what they need.",
    })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Any vendor, any slip." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "“Did my order come in?”" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Web app" })).toBeInTheDocument();
  });

  it.each(["/", "/receiving", "/inventory", "/ordering", "/about"])(
    "gives every image and inline drawing an alternative or decorative label on %s",
    async (path) => {
      const container = await renderPage(path);

      for (const image of container.querySelectorAll("img")) {
        expect(image.hasAttribute("alt"), image.outerHTML).toBe(true);
      }
      for (const drawing of container.querySelectorAll("svg")) {
        const decorative = drawing.closest('[aria-hidden="true"]');
        const labelled = drawing.getAttribute("aria-label") || drawing.closest('[role="img"][aria-label]');
        expect(decorative || labelled, drawing.outerHTML).toBeTruthy();
      }
    },
  );
});
