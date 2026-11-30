import { Grid } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { IconAlertTriangle, IconArrowRight, IconArrowUpRight, IconCheck, IconLink, IconPencil } from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import { Phone } from "@/components/receiving/ReceivingDemo";
import { AppWindow, aw } from "@/components/AppWindow";
import { ChangeLogWindow, RAIL, RAIL_LABELS, Stats } from "./OrderingWindow";
import { OrderingResponsive } from "./OrderingResponsive";
import { OrderingDocuments } from "./OrderingDocuments";
import { OrderingMobileBilling, OrderingMobileLog } from "./OrderingMobile";
import raw from "./Ordering.module.css";

const c = raw as Record<string, string>;
const o = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

const EXPECTED: [string, string, string, string][] = [
  ["PO-2291", "Protolabs", "Microfluidic cartridge housings · 200", "due Dec 4"],
  ["PO-2288", "McMaster-Carr", "Harmonic drive gearbox, 50:1 ×4", "due Dec 2"],
  ["PO-2285", "Grainger", "Loctite 4011 medical adhesive, 20g ×12", "due Dec 1"],
];

export function HandOff() {
  return (
    <Section id="hand-off" className={o("sec")}>
      <Grid gutter={{ base: 40, md: 64 }}>
        <Grid.Col span={{ base: 12, md: 5 }} className={o("copy")}>
          <SectionHeader title="Then it's a receiving job."
            body="Every purchase order shows up in receiving as expected. When the box lands, it's checked against the order, partial deliveries stay open until the rest arrives, and the receipt matches back to the PO. Invoices sync in from your bill pay platform, and if you don't run an ERP, Sanyya does the three-way match itself." />
          <Link to="/receiving" className={o("link")}>See how receiving works <IconArrowRight size={16} stroke={1.5} aria-hidden="true" /></Link>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <div className={o("phoneCrop")} role="img" aria-label="Receiving app, Expected list: PO-2291 Protolabs, 120 of 200 received, 80 open; PO-2288 McMaster-Carr; PO-2285 Grainger.">
            <Phone style={{ height: "var(--ph)", maxWidth: "100%" }}>
              <div className={o("screen")}>
                <div className={o("scrHead")}><h3 style={{ margin: 0, font: "inherit" }}>Expected</h3><span className={o("mono", "dim")}>3 POs</span></div>
                {EXPECTED.map(([po, v, what, due], i) => (
                  <div key={po} className={o("exp", ...(i === 0 ? ["expOpen"] : []))}>
                    <div className={o("expTop")}><span className={o("mono")}>{po}</span><span className={o("mono", "dim")}>{due}</span></div>
                    <div className={o("expV")}>{v}</div>
                    <div className={o("expW")}>{what}</div>
                    {i === 0 && (
                      <div className={o("expMore")}>
                        <div className={o("expTop")}><span>120 of 200 received</span><span className={o("amberTxt")}>80 open</span></div>
                        <div className={o("prog")} aria-hidden="true"><i /></div>
                        <div className={o("mono", "dim")}>Received Nov 28 by Oliver Wood</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Phone>
          </div>
        </Grid.Col>
      </Grid>
    </Section>
  );
}

const POS: [string, string, string, string, string, string][] = [
  ["PO-2291", "Protolabs", "$3,080.00", "$7,700.00", "$4,620.00", "OPEN"],
  ["PO-2288", "McMaster-Carr", "$918.00", "$612.00", "−$306.00", "OPEN"],
  ["PO-2285", "Grainger", "$214.80", "$214.80", "$0.00", "CLOSED"],
  ["PO-2279", "Digi-Key", "$1,236.50", "$2,480.00", "$1,243.50", "OPEN"],
  ["PO-2274", "Uline", "$742.10", "$742.10", "$0.00", "CLOSED"],
  ["PO-0042", "Silicon Valley Microelectronics", "$1,176,000.00", "$1,800,000.00", "$624,000.00", "STANDING"],
  ["PO-2268", "McMaster-Carr", "$389.40", "$389.40", "$0.00", "CLOSED"],
];
function BillView() {
  return (
    <>
      <div className={o("poList")} aria-hidden="true">
        <h3 className={o("vt")} style={{ margin: 0 }}>Purchase orders</h3>
        <table className={aw("tbl")}>
          <thead><tr><th>PO</th><th>Vendor</th><th className={aw("num")}>Invoiced</th><th className={aw("num")}>PO value</th><th className={aw("num")}>Remaining</th><th>Status</th></tr></thead>
          <tbody>{POS.map(([po, v, inv, val, rem, st]) => (
            <tr key={po}><td>{po}</td><td>{v}</td><td className={aw("num")}>{inv}</td><td className={aw("num")}>{val}</td>
              <td className={`${aw("num")} ${rem.startsWith("−") ? o("redTxt") : ""}`}>{rem}</td><td><span className={o("chip")}>{st}</span></td></tr>))}</tbody>
        </table>
      </div>
      <div className={o("drawer")}>
        <div className={o("dTop")}><span className={o("mono", "dim")}>PURCHASE ORDER</span><span className={o("small")}>Open as page <IconArrowUpRight size={12} stroke={1.5} aria-hidden="true" /></span></div>
        <div className={o("btns")}><span className={o("ghost")}>View PDF</span><span className={o("ghost", "ghostHover")}>Compare documents</span></div>
        <div><h3 className={o("vt")} style={{ margin: 0 }}>PO-2288<span className={o("chip")}>OPEN</span></h3><div className={o("sub")}>McMaster-Carr · Facilities</div></div>
        <Stats over pct={100} items={[["INVOICED", "$918.00"], ["OVER BY", "$306.00", true], ["PO VALUE", "$612.00"]]} label={<><IconAlertTriangle size={13} stroke={1.5} aria-hidden="true" />150% used</>} />
        <span className={o("mono", "dim")}>Authorized $612.00, 67% of what was billed.</span>
        <div className={o("small")}>Harmonic drive gearbox, 50:1 · Qty 4 · $153.00 · $612.00</div>
        <div><span className={o("mono", "dim")}>Invoices against this PO</span><div className={o("revRow")} style={{ marginTop: 6 }}><span className={o("mono")}>INV-55120 · Nov 26 <span className={o("chip")}>OPEN</span></span><span className={o("mono")}>$918.00</span></div></div>
        <ul className={o("act")}>
          <li><IconLink size={14} stroke={1.5} aria-hidden="true" /><span>System matched INV-55120 to PO-2288 <small>· automatically, from its PO reference</small></span></li>
          <li><IconCheck size={14} stroke={1.5} aria-hidden="true" /><span>Katie Bell approved REQ-1191</span></li>
          <li><IconPencil size={14} stroke={1.5} aria-hidden="true" /><span>Cho Chang raised REQ-1191</span></li>
        </ul>
      </div>
    </>
  );
}
export function OverBilling() {
  return (
    <Section id="over-billing">
      <div className={o("billHead")} style={{ maxWidth: "52ch" }}>
        <SectionHeader title="And the bill has to add up."
          body="Invoices sync in from your bill pay platform and match to their PO on their own. Sanyya lines up the PO, the invoice and the packing slip side by side, so when a vendor bills for more than you ordered or received, you see it before anyone pays." />
      </div>
      <OrderingResponsive mobile={<OrderingMobileBilling />} desktop={<div className={o("billVis")} role="img" aria-label="PO-2288 from McMaster-Carr: PO value $612, invoiced $918, over by $306. The invoice bills 6 harmonic drive gearboxes; the PO and packing slip show 4.">
        <AppWindow mode="static" variant="bill" rail={RAIL} railLabels={RAIL_LABELS} railOn={2}
          views={[{ name: "Purchase orders", icon: RAIL[2], title: "", body: "", render: BillView }]} />
        <div className={`${o("compare")} ${o("wideBox")}`} aria-hidden="true">
          <span className={o("mono", "dim")}>1 PO · 1 INVOICE · 1 PACKING SLIP</span>
          <div className={o("strip")}><OrderingDocuments /></div>
        </div>
      </div>} />
    </Section>
  );
}

export function ChangeLog() {
  return (
    <Section id="change-log">
      <SectionHeader title="And it holds up when someone asks."
        body="Every change to approvers, thresholds, vendors and PO terms is one row: who made it, what changed, and the before and after. Filter it, search it, export it." />
      <SectionContent><OrderingResponsive mobile={<OrderingMobileLog />} desktop={<ChangeLogWindow />} /></SectionContent>
    </Section>
  );
}
