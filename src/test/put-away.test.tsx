import { MantineProvider } from "@mantine/core";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ReceiptToInventory, PUT_AWAY_CYCLE_MS, PUT_AWAY_MENU_SECONDS } from "@/components/receiving/ReceiptToInventory";

vi.mock("@mantine/hooks", async (original) => ({ ...await original<typeof import("@mantine/hooks")>(), useMediaQuery: () => true }));
vi.mock("framer-motion", async (original) => ({ ...await original<typeof import("framer-motion")>(), useInView: () => true }));
afterEach(cleanup);

describe("put-away example", () => {
  it("keeps the mobile received quantity at 4, rather than the accumulated on-hand count", () => {
    const view = render(<MantineProvider><ReceiptToInventory data={{
      rcv: "RCV-00431", item: "Loctite 4011 medical adhesive, 20g", qty: 4,
      lot: "LT-23118", exp: "2026-12-09", loc: "Flammables cabinet 1", from: 6,
      options: ["Flammables cabinet 1"], rows: [],
    }} /></MantineProvider>);
    const row = view.container.querySelector("tbody tr");
    expect(row?.querySelector("td:last-child")?.textContent).toBe("4");
  });
  it("halves the desktop loop from 7200ms to 3600ms", () => {
    expect(PUT_AWAY_CYCLE_MS).toBe(3600);
  });
  it("opens and closes the dropdown in 150ms", () => {
    expect(PUT_AWAY_MENU_SECONDS).toBe(0.15);
  });
});