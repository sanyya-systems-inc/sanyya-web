import { type ReactNode } from "react";
import { Grid } from "@mantine/core";
import { IconBell, IconCheck, IconChevronDown, IconHandStop, IconMapPin, IconMinus, IconPackage, IconPlus } from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import { ReceiptToInventory, type RtiData } from "@/components/receiving/ReceiptToInventory";
import { useClock } from "@/components/receiving/DockPanel";
import { PinnedPhoneSteps, type PhoneStep } from "@/components/PinnedPhoneSteps";
import mark from "@/assets/sanyya-mark-gradient-2.png.asset.json";
import figImport from "@/assets/figures/inventory-import-spreadsheet.svg.asset.json";
import dockRaw from "@/components/receiving/DockPanel.module.css";
import { LazyImg } from "@/components/LazyImg";
import raw from "./InventorySections.module.css";

const k = { ...(dockRaw as Record<string, string>), ...(raw as Record<string, string>) };
const cx = (...n: (string | false)[]) => n.filter(Boolean).map((x) => k[x as string] ?? "").join(" ");

const HW: RtiData = {
  rcv: "RCV-00431", item: "Loctite 4011 medical adhesive, 20g", qty: 4, lot: "LT-23118", exp: "2026-12-09", loc: "Flammables cabinet 1", from: 6,
  options: ["Warehouse A / Rack 3", "Cleanroom / Shelf 4", "Flammables cabinet 1", "Robotics bay / Drawer 2", "Quarantine / Bin Q2"],
  rows: [
    ["Fetal bovine serum, 500mL", "Freezer B / Shelf 2", "DP-4471", "2026-12-20", "12"],
    ["Isopropyl alcohol 99%, 1gal", "Flammables cabinet 1", "IP-7720", "2027-03", "3"],
    ["AZ 1512 photoresist, 500mL", "Cleanroom / Shelf 4", "SW-0912", "2028-05", "9"],
    ["Harmonic drive gearbox, 50:1", "Robotics bay / Drawer 2", "—", "—", "4"],
  ],
};

export function BuiltFromReceiving() {
  return (
    <Section id="from-receiving">
      <SectionHeader title="Receiving leads. Inventory follows." body="When a delivery is checked in, its items, quantities, lots and expiry dates go straight into inventory, along with where they were put. No second system and no double entry." />
      <SectionContent><ReceiptToInventory data={HW} /></SectionContent>
    </Section>
  );
}

function ImportVisual() {
  return (
    <div className={cx("impFig")} role="img" aria-label="inventory.csv with 214 rows imported: 214 items across 11 locations">
      <LazyImg src={figImport.url} alt="" className={cx("impImg")} />
    </div>
  );
}

export function StartWhereYouAre() {
  return (
    <Section id="start-where">
      <Grid gutter={{ base: 40, md: 64 }} align="center">
        <Grid.Col span={{ base: 12, md: 5 }}>
          <SectionHeader title="Bring what you have, or start fresh." body="Upload your current inventory from a spreadsheet and Sanyya picks up from there. Or skip it, and let your inventory build itself from your next delivery onward." />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 7 }}><ImportVisual /></Grid.Col>
      </Grid>
    </Section>
  );
}

function Scr({ head, children, button }: { head: string; children: ReactNode; button: ReactNode }) {
  return (
    <div className={cx("scr")}>
      <div className={cx("appHead")}><span className={cx("mono")}>{head}</span></div>
      <div className={cx("scrBody")}>{children}</div>
      <div className={cx("foot")}><div className={cx("btn")}>{button}</div></div>
    </div>
  );
}

function ItemHead({ icon, name, loc }: { icon: ReactNode; name: string; loc: string }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <span className={cx("iconTile")}>{icon}</span>
      <div><div style={{ fontWeight: 500 }}>{name}</div><div className={cx("mono", "muted")}>{loc}</div></div>
    </div>
  );
}

const USAGE: [string, string, string, string][] = [["−2", "Cho Chang", "CC", "now"], ["−5", "Oliver Wood", "OW", "Nov 21"], ["−3", "Cho Chang", "CC", "Nov 20"], ["−4", "Oliver Wood", "OW", "Nov 18"]];
function UsageScreen() {
  const t = useClock();
  const logged = t > 1400;
  return (
    <Scr head="Inventory · Log usage" button={logged ? <><IconCheck size={16} stroke={1.5} aria-hidden="true" /> Logged</> : "Log usage"}>
      <ItemHead icon={<IconHandStop size={20} stroke={1.5} aria-hidden="true" />} name="Nitrile gloves, M" loc="Lot NG-4471 · Exp 2028-03" />
      <div className={cx("big")}><span className={cx("bigNum")}>{logged ? 23 : 25}</span><span className={cx("muted")}>on hand</span></div>
      <div className={cx("stepper")}><span><IconMinus size={18} stroke={1.5} aria-hidden="true" /></span><span className={cx("mono")} style={{ fontSize: 22 }}>{t > 400 ? 2 : 1}</span><span><IconPlus size={18} stroke={1.5} aria-hidden="true" /></span></div>
      <div className={cx("lbl")}>LOCATION</div>
      <div className={cx("select")}><IconMapPin size={15} stroke={1.5} aria-hidden="true" /><span>Clean room / Shelf 1</span></div>
      <div className={cx("lbl")}>RECENT USAGE</div>
      <div className={cx("hist")}>
        {(logged ? USAGE : USAGE.slice(1)).map(([q, who, ini, when]) => (
          <div key={q + when} className={cx("useRow", logged && when === "now" && "rise")}><span className={cx("mono")}>{q}</span><span className={cx("avatar")}>{ini}</span><span>{who}</span><span className={cx("muted", "mono")}>{when}</span></div>
        ))}
      </div>
    </Scr>
  );
}

const REASONS = ["Shelf count", "Damaged", "Used", "Found"];
const HIST: [string, string, string, string][] = [["−2", "Shelf count", "Oliver Wood", "14:20"], ["+10", "RCV-00402", "Oliver Wood", "Nov 18"], ["−1", "Used", "Cho Chang", "Nov 19"]];
function AdjustScreen() {
  const t = useClock();
  const open = t > 700 && t < 1500;
  const saved = t > 2100;
  return (
    <Scr head="Inventory · Adjust count" button={saved ? <><IconCheck size={16} stroke={1.5} aria-hidden="true" /> Saved</> : "Save adjustment"}>
      <ItemHead icon={<IconPackage size={20} stroke={1.5} aria-hidden="true" />} name="AZ 1512 photoresist, 500mL" loc="Cleanroom / Shelf 4" />
      <div className={cx("big")}><span className={cx("bigNum")}>{t > 350 ? 7 : 9}</span><span className={cx("muted")}>{t > 350 ? "counted (was 9)" : "on hand"}</span></div>
      <div className={cx("amberLine")} style={{ opacity: t > 350 ? 1 : 0 }}>Min 10 · below minimum</div>
      <div className={cx("lbl")}>REASON</div>
      <div className={cx("selWrap")}>
        <div className={cx("select", open && "selFocus")}><span className={cx(t < 1500 && "muted")}>{t >= 1500 ? "Shelf count" : "Choose reason"}</span><IconChevronDown size={14} stroke={1.5} style={{ marginLeft: "auto" }} aria-hidden="true" /></div>
        {open && <div className={cx("dd")}>{REASONS.map((r, i) => <div key={r} className={cx("opt", i === 0 && t > 1100 && "optHi")}>{r}</div>)}</div>}
      </div>
      <div className={cx("lbl")}>HISTORY</div>
      <div className={cx("hist")}>
        {(saved ? HIST : HIST.slice(1)).map(([q, r, who, when]) => (
          <div key={q + when} className={cx("histRow", saved && q === "−2" && "rise")}><span className={cx("mono")}>{q}</span><span>{r}</span><span className={cx("muted")}>{who} · {when}</span></div>
        ))}
      </div>
    </Scr>
  );
}

const NOTES = ["Low stock: AZ 1512 photoresist, 500mL, 7 left (min 10). Cleanroom / Shelf 4.", "Expiring in 16 days: Loctite 4011 medical adhesive, 20g, 6 on hand. Flammables cabinet 1."];
function AlertScreen() {
  const t = useClock();
  return (
    <div className={cx("lock")}>
      <div className={cx("lockTime")}>10:42</div>
      <div className={cx("lockDate")}>Mon Nov 23</div>
      {NOTES.map((n, i) => (
        <div key={n} className={cx("note", t > 300 + i * 700 && "noteOn")}>
          <div className={cx("noteHead")}><img src={mark.url} alt="" width={18} height={18} /><span>Sanyya</span><span className={cx("noteNow")}>{i === 0 ? "now" : "2m ago"}</span></div>
          <div className={cx("noteText")}><IconBell size={14} stroke={1.5} aria-hidden="true" /> {n}</div>
        </div>
      ))}
    </div>
  );
}

const COUNT_STEPS: PhoneStep[] = [
  { name: "Log usage", h: "Log usage.", b: "Take items as you use them, and the count updates on its own.", S: UsageScreen },
  { name: "Adjust", h: "Adjust after a shelf count.", b: "Found something different? Fix the count and give a reason. Every change is kept.", S: AdjustScreen },
  { name: "Alerts", h: "Get told before you run out.", b: "Set a minimum for each item. When stock gets close, you hear about it in the app, by email and in Slack.", S: AlertScreen },
];

export function CountsStayRight() {
  return (
    <Section id="counts">
      <SectionHeader title="Counts that stay right." />
      <SectionContent><PinnedPhoneSteps steps={COUNT_STEPS} side="left" mobileNames={false} /></SectionContent>
    </Section>
  );
}
