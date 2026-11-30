import type { ReactNode } from "react";
import raw from "./Ordering.module.css";

const c = raw as Record<string, string>;
const o = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");
const ITEM = 'Harmonic drive gearbox, 50:1';
const DOCS: { type: string; no: string; cols: string[]; row: ReactNode[]; totals: { label: string; value: string; highlight?: boolean }[] }[] = [
  { type: "PURCHASE ORDER", no: "PO-2288", cols: ["Description", "Qty", "Unit price", "Total"], row: [ITEM, "4", "$153.00", "$612.00"], totals: [{ label: "Subtotal", value: "$612.00" }, { label: "Total", value: "$612.00" }] },
  { type: "INVOICE", no: "INV-55120", cols: ["Description", "Qty", "Unit price", "Total"], row: [ITEM, <span key="q" className={o("redHl")}>6</span>, "$153.00", <span key="t" className={o("redHl")}>$918.00</span>], totals: [{ label: "Subtotal", value: "$918.00", highlight: true }, { label: "Total", value: "$918.00", highlight: true }] },
  { type: "PACKING SLIP", no: "PS-3310", cols: ["Description", "Qty ordered", "Qty shipped"], row: [ITEM, "4", "4"], totals: [{ label: "Qty ordered", value: "4" }, { label: "Qty shipped", value: "6" }] },
];

/** Identical document content for the desktop strip and mobile swipe row. */
export function OrderingDocuments() {
  return DOCS.map((doc) => (
    <div key={doc.no} className={o("doc")}>
      <div className={o("docTop")}>
        <b className={o("docVendor")}>McMaster-Carr</b>
        <h3 className={o("docTitle")} style={{ margin: 0 }}>{doc.type}<small>{doc.no}</small></h3>
      </div>
      <hr className={o("docRule")} />
      <table className={o("docTbl")}>
        <thead><tr>{doc.cols.map((col, i) => <th key={col} className={i > 0 ? o("n") : undefined}>{col}</th>)}</tr></thead>
        <tbody><tr>{doc.row.map((cell, i) => <td key={i} className={i > 0 ? o("n") : undefined}>{cell}</td>)}</tr></tbody>
      </table>
      <div className={o("docTotals")}>{doc.totals.map((total) => (
        <div key={total.label} className={o("docTotalRow")}>
          <span>{total.label}</span>
          <span className={total.highlight ? o("redHl") : undefined}>{total.value}</span>
        </div>
      ))}</div>
    </div>
  ));
}