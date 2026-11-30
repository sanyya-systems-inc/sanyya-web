import { describe, expect, it } from "vitest";
import { approvalChange, standingInvoices } from "@/components/ordering/ordering-data";

describe("Ordering approval example", () => {
  it("adds a third approver over $25,000, starting from two", () => {
    expect(approvalChange).toEqual({ threshold: 25_000, before: 2, after: 3 });
  });
  it("keeps the same three standing PO invoice amounts and statuses in both layouts", () => {
    expect(standingInvoices).toEqual([
      ["INV-8841", "Nov 18", "OPEN", "$48,200"],
      ["INV-8790", "Oct 21", "PAID", "$61,900"],
      ["INV-8712", "Sep 19", "PAID", "$55,300"],
    ]);
  });
});