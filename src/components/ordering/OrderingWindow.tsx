import type { ReactNode } from "react";
import { IconBuildingStore, IconCheck, IconChecks, IconFileText, IconHistory, IconHome, IconPackage, IconReceipt, IconSearch, IconDownload } from "@tabler/icons-react";
import { AppWindow, aw, delay as d, type AppView } from "@/components/AppWindow";
import { PageHero } from "@/components/PageHero";
import { approvalChange, approvalThreshold, orderingCaptions, orderingLog as LOG, standingInvoices as INVOICES } from "./ordering-data";
import { OrderingResponsive } from "./OrderingResponsive";
import { OrderingMobileHero } from "./OrderingMobile";
import raw from "./Ordering.module.css";

const c = raw as Record<string, string>;
const o = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");
const ic = { size: 20, stroke: 1.5, "aria-hidden": true } as const;
export const RAIL = [<IconHome key="a" {...ic} />, <IconChecks key="b" {...ic} />, <IconFileText key="c" {...ic} />, <IconReceipt key="d" {...ic} />, <IconPackage key="e" {...ic} />, <IconBuildingStore key="f" {...ic} />];
export const RAIL_LABELS = ["Home", "Approvals", "Purchase orders", "Invoices", "Packing slips", "Vendors"];

export function Av({ i }: { i: string }) { return <span className={o("av")}>{i}</span>; }
function Btns({ ghost, primary }: { ghost: string[]; primary?: string }) {
  return <span className={o("btns")}>{ghost.map((g) => <span key={g} className={o("ghost")}>{g}</span>)}{primary && <span className={o("primary")}>{primary}</span>}</span>;
}
export function Stats({ items, pct, label, over }: { items: [string, string, boolean?][]; pct: number; label: ReactNode; over?: boolean }) {
  return (
    <div className={o("statsWrap")}>
      <div className={o("stats")}>{items.map(([k, v, red], i) => <div key={k} className={o("stat", ...(red ? ["red"] : []))}><span className={aw("lbl")}>{k}</span><span className={o(i === 0 ? "statBig" : "statVal")}>{v}</span></div>)}</div>
      <div className={o("barRow")}><div className={o("bar", ...(over ? ["barOver"] : []))} aria-hidden="true"><i style={{ width: `${over ? 67 : pct}%` }} /></div><span className={o("mono", "dim", ...(over ? ["redTxt"] : []))}>{label}</span></div>
    </div>
  );
}

const FIELDS: [string, string][] = [["Vendor", "McMaster-Carr"], ["Title", "Robotics parts for LINE-2"], ["Project", "LINE-2"], ["Needed by", "Dec 12"], ["Urgency", "Normal"], ["Department", "Engineering"]];
function KV({ k, v, n = 0 }: { k: string; v: string; n?: number }) {
  return <div className={o("field")}><span className={aw("lbl")}>{k}</span><span className={`${o("val")} ${aw("fade")}`} style={d(150 + n * 150)}>{v}</span></div>;
}
function RequestView() {
  return (
    <>
      <div className={o("vh")}>
        <div><h3 className={o("vt")} style={{ margin: 0 }}>New purchase order</h3><div className={o("sub")}>One page. The number is issued when it's approved.</div></div>
        <Btns ghost={["Start from a quote", "Repeat an order"]} primary="Review →" />
      </div>
      <div className={o("reqGrid")}>
        <div className={o("reqCol")}>
          <div className={o("panel")}>
            <h3 className={o("cardHead")} style={{ margin: 0 }}>The order</h3>
            <div className={o("fields")}>{FIELDS.map(([k, v], i) => <KV key={k} k={k} v={v} n={i} />)}</div>
          </div>
          <div className={o("panel")}>
            <div className={o("itemsHead")}><h3 className={o("cardHead")} style={{ margin: 0 }}>Items</h3><div className={o("totals")}><span>Subtotal $612.00</span><span>Tax $0.00</span><span>Shipping $0.00</span><span className={o("tot")}>Total $612.00</span></div></div>
            <table className={o("items")}>
              <thead><tr><th>#</th><th>Description</th><th className={o("n")}>Qty</th><th className={o("n")}>Unit price</th><th className={o("n")}>Total</th></tr></thead>
              <tbody><tr className={aw("fade")} style={d(1000)}><td>1</td><td>Harmonic drive gearbox, 50:1<span className={o("sku")}>SKU 7022A11</span></td><td className={o("n")}>4</td><td className={o("n")}>$153.00</td><td className={o("n")}>$612.00</td></tr></tbody>
            </table>
          </div>
          <div className={o("two")}>
            <div className={o("panel", "mini")}><h3 className={o("cardHead")} style={{ margin: 0 }}>Your fields</h3><span className={o("kvLine")}><span className={aw("lbl")}>Expense account</span><span className={o("val")}>6120 Shop supplies</span></span></div>
            <div className={o("panel", "mini")}><h3 className={o("cardHead")} style={{ margin: 0 }}>How it prints</h3><span className={o("kvLine")}><span className={aw("lbl")}>Ship to</span><span className={o("val")}>Warehouse A</span></span><span className={o("kvLine")}><span className={aw("lbl")}>Payment terms</span><span className={o("val")}>Net 30</span></span></div>
          </div>
        </div>
        <div className={o("previewCol")}>
          <span className={aw("lbl")}>Preview</span>
          <div className={o("paper")} aria-hidden="true">
            <div className={o("pTop")}><span className={o("pAddr")}><b>Your company</b><span>1200 Harbor Way</span><span>Suite 400</span><span>Oakland, CA 94607</span></span><span className={o("pRight")}><b>PURCHASE ORDER</b><small>Number on approval</small></span></div>
            <hr className={o("pRule")} />
            <div className={o("pLbl")}>VENDOR</div><div>McMaster-Carr</div>
            <div className={o("pHead")}><span>Description</span><span>Qty</span><span>Unit price</span><span>Total</span></div>
            <div className={o("pRow")}><span>Harmonic drive gearbox, 50:1</span><span>4</span><span>$153.00</span><span>$612.00</span></div>
            <div className={o("pTot")}>Total $612.00</div>
            <div className={o("pFoot")}>Ship to Warehouse A · Net 30</div>
          </div>
        </div>
      </div>
    </>
  );
}

type Step = { role: string; name: string; i: string; s: "done" | "current" | "todo" };
function ApprovalCard({ head, steps, result, rule, n }: { head: string; steps: Step[]; result?: string; rule: string; n: number }) {
  return (
    <div className={`${o("panel", "card")} ${aw("fade")}`} style={d(n * 150)}>
      <h3 className={o("cardHead")} style={{ margin: 0 }}>{head}</h3>
      <ol className={o("path")}>
        {steps.map((s, i) => (
          <li key={s.role} className={`${o("pstep", `p-${s.s}`)} ${aw("fade")}`} style={d(300 + n * 150 + i * 200)}>
            <span className={o("dot")}>{s.s === "done" && <IconCheck size={12} stroke={1.5} aria-hidden="true" />}</span>
            <span className={o("pRole")}>{s.role}</span><span className={o("who")}><Av i={s.i} />{s.name}</span>
            {result && i === steps.length - 1 && <span className={o("chip", "chipOn", "rowChip")}>{result.toUpperCase()}</span>}
          </li>))}
      </ol>
      <div className={o("mono")}>{rule}</div>
      <div className={o("mono", "dim")}>Approved by Lee Jordan · v1 · Nov 21, 10:14</div>
    </div>
  );
}
function ApproveView() {
  return (
    <>
      <div className={aw("vHead")}><div className={aw("vTitleRow")}><h3 className={aw("vTitle")} style={{ margin: 0 }}>Approvals</h3><span className={aw("lbl")}>1 in flight · 1 approved</span></div></div>
      <div className={o("two", "approve")}>
        <ApprovalCard n={0} head="REQ-1182 · Nitrile gloves restock · $400" result="Approved" rule="Rule: under $1,000 → 1 approver"
          steps={[{ role: "Team lead", name: "Lee Jordan", i: "LJ", s: "done" }]} />
        <ApprovalCard n={1} head="REQ-1187 · Benchtop flow cytometer, 3-laser · $90,000" rule={`Rule: over ${approvalThreshold} → ${approvalChange.after} approvers`}
          steps={[{ role: "Team lead", name: "Lee Jordan", i: "LJ", s: "done" }, { role: "Head of Ops", name: "Oliver Wood", i: "OW", s: "current" }, { role: "Finance", name: "Katie Bell", i: "KB", s: "todo" }]} />
      </div>
      <div className={`${o("mono", "dim", "auto")} ${aw("fade")}`} style={d(900)}><IconCheck size={14} stroke={1.5} aria-hidden="true" />REQ-1179 · Grainger · Safety glasses · $86 · auto-approved at submission (under $250)</div>
    </>
  );
}

function PoHead({ no, chips, sub, btns }: { no: string; chips: string[]; sub: string; btns?: string[] }) {
  return (
    <div className={o("vh")}>
      <div><h3 className={o("vt")} style={{ margin: 0 }}>{no}{chips.map((c) => <span key={c} className={o("chip")}>{c}</span>)}</h3><div className={o("sub")}>{sub}</div></div>
      {btns && <Btns ghost={btns} />}
    </div>
  );
}
function PoView() {
  return (
    <>
      <PoHead no="PO-2291" chips={["OPEN", "REV 2"]} sub="Protolabs · Engineering · project LINE-2" btns={["View PDF", "Compare documents", "Revise PO"]} />
      <div className={o("metaLines")}>
        <span className={o("mono", "dim")}>Issued Nov 22 · Receiving: Packing slip required</span>
        <span className={o("small")}>Requested by Cho Chang on REQ-1191 · approved by Katie Bell</span>
      </div>
      <Stats items={[["INVOICED", "$3,080.00"], ["REMAINING", "$4,620.00"], ["PO VALUE", "$7,700.00"]]} pct={40} label="40% used" />
      <table className={o("items", "poItems")}>
        <thead><tr><th>Description</th><th className={o("n")}>Qty</th><th className={o("n")}>Unit price</th><th className={o("n")}>Total</th></tr></thead>
        <tbody><tr><td>Microfluidic cartridge housing, rev C<span className={o("sku")}>SKU PL-4471</span></td><td className={o("n")}>200 each</td><td className={o("n")}>$38.50</td><td className={o("n")}>$7,700.00</td></tr></tbody>
      </table>
      <div className={o("totals")}><span>Subtotal $7,700.00</span><span className={o("tot")}>Total $7,700.00</span></div>
      <div className={o("revBox")}>
        <span className={aw("lbl")}>Revisions</span>
        <div className={o("revRow")}><span className={o("mono")}><span className={o("chip", "chipOn")}>APPLIED</span> Rev 1 → Rev 2 · Qty 150 → 200 · requested by Oliver Wood · approved by Katie Bell · Nov 22</span><span className={o("linkish")}>Show changes</span></div>
      </div>
    </>
  );
}

function StandingView() {
  return (
    <>
      <PoHead no="PO-0042" chips={["OPEN", "STANDING PO"]} sub="Silicon Valley Microelectronics · Engineering · Cadence: monthly wafer supply" />
      <Stats items={[["INVOICED", "$1,176,000"], ["REMAINING", "$624,000"], ["PO VALUE", "$1,800,000"]]} pct={65} label="Partially billed · 65% used" />
      <span className={aw("lbl")}>Invoices against this PO</span>
      <table className={o("items")}>
        <thead><tr><th>Invoice</th><th>Date</th><th>Status</th><th className={o("n")}>Amount</th></tr></thead>
        <tbody>{INVOICES.map(([n, dt, st, a], i) => <tr key={n} className={aw("fade")} style={d(500 + i * 120)}><td className={o("monoCell")}>{n}</td><td>{dt}</td><td><span className={o("chip", ...(st === "PAID" ? ["chipOn"] : []))}>{st}</span></td><td className={o("n")}>{a}</td></tr>)}</tbody>
      </table>
    </>
  );
}

const VIEWS: AppView[] = [
  { name: "Request", icon: RAIL[2], railOn: 2, ...orderingCaptions[0], render: RequestView },
  { name: "Approve", icon: RAIL[1], railOn: 1, ...orderingCaptions[1], render: ApproveView },
  { name: "Purchase order", icon: RAIL[2], railOn: 2, ...orderingCaptions[2], render: PoView },
  { name: "Standing order", icon: RAIL[2], railOn: 2, ...orderingCaptions[3], render: StandingView },
];
const FOOT = <><span>3 open requests · 1 awaiting approval · 2 POs issued</span><span className={aw("sync")}><span className={aw("pulse")} />Expected in receiving · just now</span></>;

export function OrderingHero() {
  return (
    <PageHero title="Before the box arrives." label="How ordering works" mobileLayout="left">
      <OrderingResponsive mobile={<OrderingMobileHero />} desktop={<AppWindow label="Ordering views" views={VIEWS} rail={RAIL} railLabels={RAIL_LABELS} foot={FOOT} stackOnMobile variant="stage" />} />
    </PageHero>
  );
}

function LogView() {
  return (
    <>
      <div className={o("logBar")}>
        <span className={aw("chips")} style={{ marginLeft: 0 }}>{["Everything", "Approvals", "Vendors", "PO terms"].map((t, i) => <span key={t} className={o("filt", ...(i === 0 ? ["filtOn"] : []))}>{t}</span>)}</span>
        <span className={o("logTools")}>
          <span className={aw("miniSearch")}><IconSearch size={13} stroke={1.5} aria-hidden="true" />Search changes</span>
          <span className={aw("filter")}><IconDownload size={12} stroke={1.5} aria-hidden="true" />Export CSV</span>
        </span>
      </div>
      <div className={o("logWrap")}>
        <table className={`${aw("tbl")} ${o("log")}`}>
          <thead><tr><th>When</th><th>Who</th><th>What changed</th><th className={aw("detail")}>Before → After</th><th className={aw("detail")}>Area</th></tr></thead>
          <tbody>{LOG.map(([w, who, what, b, a, area]) => (
            <tr key={w + what}><td className={aw("muted")}>{w}</td><td className={o("whoCell")}>{who}</td><td className={o("what")}>{what}</td>
              <td className={aw("detail")}><span className={o("before")}>{b}</span> → <span className={o("after")}>{a}</span></td><td className={aw("detail", "muted")}>{area}</td></tr>))}</tbody>
        </table>
      </div>
    </>
  );
}
export function ChangeLogWindow() {
  return <AppWindow mode="static" variant="wide" rail={[...RAIL, <IconHistory key="g" {...ic} />]} railOn={6}
    foot={<><span>7 of 128 changes</span><span className={aw("sync")}><span className={aw("pulse")} />Kept for every change</span></>}
    views={[{ name: "Change log", icon: <IconHistory {...ic} />, title: "", body: "", render: LogView }]} />;
}
