import type { ReactNode } from "react";
import { Button } from "@mantine/core";
import { IconCheck, IconChevronLeft } from "@tabler/icons-react";
import { Phone } from "@/components/receiving/ReceivingDemo";
import { OrderingDocuments } from "./OrderingDocuments";
import { SwipeNavigation } from "@/components/SwipeNavigation";
import { useSwipeTrack } from "@/components/useSwipeTrack";
import { approvalChange, approvalThreshold, orderingCaptions, orderingLog, standingInvoices } from "./ordering-data";
import c from "./OrderingMobile.module.css";

function Chip({ children }: { children: ReactNode }) { return <span className={c["chip"]}>{children}</span>; }
function DemoAction({ children, ghost = false }: { children: ReactNode; ghost?: boolean }) {
  return <Button component="span" className={`${c["action"]} ${ghost ? c["ghost"] : ""}`}>{children}</Button>;
}
function RequestPhone() {
  return <div className={c["phone"]}><Phone><div className={c["screen"]}>
    <h3 className={c["screenTitle"]}><IconChevronLeft size={20} stroke={1.5} aria-hidden="true" />New request</h3>
    <div className={c["chips"]}>{["Start from a quote", "Repeat an order"].map((s) => <span key={s} className={`${c["chip"]} ${c["quoteChip"]}`}>{s}</span>)}</div>
    <dl className={c["fields"]}>{[["Vendor", "McMaster-Carr"], ["Item", 'Harmonic drive gearbox, 50:1'], ["Qty", "4 × $153.00"], ["Project", "LINE-2"], ["Needed by", "Dec 12"]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd className={label === "Qty" ? c["money"] : undefined}>{value}</dd></div>)}</dl>
    <div className={c["total"]}><span>Total</span><span className={c["money"]}>$612.00</span></div>
    <div className={`${c["actions"]} ${c["singleAction"]}`}><DemoAction>Submit for approval</DemoAction></div>
  </div></Phone></div>;
}
function ApprovalPhone() {
  return <div className={c["phone"]}><Phone><div className={c["screen"]}>
    <h3 className={`${c["screenTitle"]} ${c["screenTitleSolo"]}`}>Approval needed</h3>
    <div className={c["requestSummary"]}><p>REQ-1187 · Benchtop flow cytometer, 3-laser</p><p className={c["amount"]}>$90,000</p><p className={c["muted"]}>Requested by Lee Jordan</p></div>
    <ol className={c["chain"]}>
      {[["Team lead", "Lee Jordan", "done"], ["Head of ops", "Oliver Wood", "current"], ["Finance", "Katie Bell", "pending"]].map(([role, person, status]) => <li key={role} className={status === "current" ? c["current"] : status === "pending" ? c["pending"] : undefined}><span className={c["circle"]}>{status === "done" && <IconCheck size={16} stroke={1.5} aria-hidden="true" />}</span><div><span className={c["role"]}>{role}</span><span className={c["person"]}>{person}</span></div></li>)}
    </ol>
    <p className={c["rule"]}>Over {approvalThreshold} → {approvalChange.after} approvers</p>
    <div className={c["actions"]}><DemoAction ghost>Decline</DemoAction><DemoAction>Approve</DemoAction></div>
  </div></Phone></div>;
}
function Metric({ label, value, large = false }: { label: string; value: string; large?: boolean }) {
  return <div className={c["metric"]}><span className={c["metricLabel"]}>{label}</span><span className={large ? c["amount"] : c["metricValue"]}>{value}</span></div>;
}
function Meter({ used }: { used: 40 | 65 | 150 }) {
  return <div className={c["meter"]}><div className={`${c["bar"]} ${used === 40 ? c["used40"] : used === 65 ? c["used65"] : c["over"]}`} aria-hidden="true" /><span className={`${c["rule"]} ${used === 150 ? c["red"] : ""}`}>{used}% used</span></div>;
}
function PoHeading({ no, chips, sub }: { no: string; chips: string[]; sub: string }) {
  return <div className={c["poHeading"]}><h3>{no}</h3><div className={c["chips"]}>{chips.map((chip) => <Chip key={chip}>{chip}</Chip>)}</div><p className={c["muted"]}>{sub}</p></div>;
}
function OrderedCard() {
  return <div className={c["spotlight"]}>
    <PoHeading no="PO-2291" chips={["OPEN", "REV 2"]} sub="Protolabs · Engineering" />
    <Metric label="Invoiced" value="$3,080.00" large />
    <div className={c["metrics"]}><Metric label="Remaining" value="$4,620.00" /><Metric label="PO value" value="$7,700.00" /></div>
    <Meter used={40} /><p>Requested by Cho Chang · approved by Katie Bell</p>
  </div>;
}
function StandingCard() {
  return <div className={c["spotlight"]}>
    <PoHeading no="PO-0042" chips={["OPEN", "STANDING PO"]} sub="Silicon Valley Microelectronics · Cadence: monthly wafer supply" />
    <div className={c["metrics"]}><Metric label="Invoiced" value="$1,176,000" /><Metric label="Remaining" value="$624,000" /></div>
    <Meter used={65} /><p>Invoices against this PO</p>
    <div className={c["invoices"]}>{standingInvoices.map(([no, date, status, amount]) => <div key={no} className={c["invoice"]}><div><span>{no}</span><small>{date}</small></div><div><span>{amount}</span><Chip>{status}</Chip></div></div>)}</div>
  </div>;
}
export function OrderingMobileHero() {
  const visuals = [<RequestPhone key="request" />, <ApprovalPhone key="approve" />, <div key="ordered" className={c["phone"]}><Phone><div className={c["screen"]}><OrderedCard /></div></Phone></div>, <div key="standing" className={c["phone"]}><Phone><div className={c["screen"]}><StandingCard /></div></Phone></div>];
  const labels = ["REQUEST", "APPROVE", "ORDERED", "STANDING PO"];
  return <div className={c["steps"]}>{orderingCaptions.map((caption, i) => <section key={caption.title} className={c["step"]} aria-label={labels[i]}><span className={c["stepLabel"]}>{labels[i]}</span><h3 className={c["headline"]}>{caption.title}</h3><p className={c["caption"]}>{caption.body}</p>{visuals[i]}</section>)}</div>;
}
export function OrderingMobileBilling() {
  const { track, active, go } = useSwipeTrack();
  return <div className={c["billing"]}>
    <div className={c["spotlight"]}><h3 className={c["headline"]}>PO-2288 · McMaster-Carr</h3><div className={c["metric"]}><span className={c["metricLabel"]}>Over by</span><span className={c["overAmount"]}>$306.00</span></div><Metric label="PO value" value="$612.00" /><Meter used={150} /><p className={c["rule"]}>INV-55120 · $918.00 · matched automatically</p></div>
    <div className={c["comparison"]}><span className={c["comparisonLabel"]}>1 PO · 1 INVOICE · 1 PACKING SLIP</span><div ref={track} className={c["sheets"]} tabIndex={0} role="region" aria-label="Compare purchase order, invoice and packing slip"><OrderingDocuments /></div><SwipeNavigation labels={["Purchase order", "Invoice", "Packing slip"]} active={active} onSelect={go} /></div>
  </div>;
}
export function OrderingMobileLog() {
  return <div className={c["log"]}>
    <div className={c["filters"]}>{["Everything", "Approvals", "Vendors", "PO terms"].map((filter, i) => <span key={filter} className={`${c["chip"]} ${i === 0 ? c["filterOn"] : ""}`}>{filter}</span>)}</div>
    {orderingLog.slice(0, 3).map(([when, who, what, before, after]) => <div key={when} className={`${c["spotlight"]} ${c["mini"]}`}><p className={c["logMeta"]}>{when} · {who}</p><p className={c["change"]}>{what}</p><p className={c["beforeAfter"]}><span className={c["muted"]}>{before}</span> → {after}</p></div>)}
    <span className={c["fullLog"]}>See the full log</span>
  </div>;
}