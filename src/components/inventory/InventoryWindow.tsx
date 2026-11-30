import { useEffect, useState, type ReactNode } from "react";
import { IconAlertTriangle, IconBell, IconBolt, IconBottle, IconChevronDown, IconClockHour4, IconDroplet, IconFlask, IconHandStop, IconMapPin, IconPackage, IconHexagon, IconRuler2, IconLink, IconBattery2, IconEyeglass, IconSearch, IconTool } from "@tabler/icons-react";
import { AppWindow, type AppView } from "@/components/AppWindow";
import { PageHero } from "@/components/PageHero";
import { useMediaQuery } from "@mantine/hooks";
import { InventoryCarousel } from "./InventoryCarousel";
import { InventoryPhoneScreen, type PhoneStockGroup, type PhoneStockRow } from "./InventoryPhoneScreen";
import { Phone } from "@/components/receiving/ReceivingDemo";
import { Section } from "@/components/Section";
import heroClasses from "./InventoryHero.module.css";
import { INVENTORY_ROWS as ROWS, INVENTORY_STATUS as STATUS, INVENTORY_LOCATIONS, INVENTORY_LOCATION_TREE, INVENTORY_AREA_COUNT, INVENTORY_SEARCH_QUERY as Q, INVENTORY_SEARCH_ROWS, INVENTORY_NEXT_YEAR_ROWS, INVENTORY_PREPREG_ROW, type InventoryRow as Row } from "./inventory-data";
import raw from "@/components/AppWindow.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");


const R = (i: number) => ROWS[i] as Row;
const n = (v: number) => v.toLocaleString("en-US");
const ICONS = [IconHexagon, IconDroplet, IconBolt, IconBottle, IconTool, IconPackage, IconFlask, IconHandStop, IconRuler2, IconLink, IconBattery2, IconEyeglass];
function ItemCell({ r }: { r: Row }) {
  const I = ICONS[ROWS.indexOf(r)] ?? IconPackage;
  return <td className={cx("item")}><span className={cx("itemIn")}><span className={cx("tile")}><I size={14} stroke={1.5} aria-hidden="true" /></span>{r.item}</span></td>;
}
function Status({ r }: { r: Row }) {
  const k = STATUS[ROWS.indexOf(r)] ?? "in";
  return <td><span className={cx("st", `st-${k}`)}>{k === "in" ? "IN STOCK" : k === "exp" ? "EXPIRING" : "LOW"}</span></td>;
}
function Toolbar({ title, count }: { title: string; count: string }) {
  return (
    <div className={cx("vHead")}>
      <div className={cx("vTitleRow")}><h3 className={cx("vTitle")} style={{ margin: 0 }}>{title}</h3><span className={cx("lbl")}>{count}</span></div>
      <span className={cx("tools")}>
        <span className={cx("miniSearch")}><IconSearch size={13} stroke={1.5} aria-hidden="true" />Search items, lots, locations</span>
        <span className={cx("filter")}>All locations <IconChevronDown size={11} stroke={1.5} aria-hidden="true" /></span>
        <span className={cx("filter")}>Any status <IconChevronDown size={11} stroke={1.5} aria-hidden="true" /></span>
      </span>
    </div>
  );
}
const d = (ms: number) => ({ animationDelay: `${ms}ms` });

function AllStock({ rowCount = ROWS.length }: { rowCount?: number } = {}) {
  return (
    <>
      <Toolbar title="All stock" count={`${rowCount} ITEMS`} />
      <div className={cx("scrollX")}>
        <table className={cx("tbl")}>
          <thead><tr><th>Item</th><th className={cx("detail")}>Location</th><th className={cx("detail")}>Lot</th><th className={cx("detail")}>Expiry</th><th>Status</th><th className={cx("num")}>On hand</th></tr></thead>
          <tbody>{ROWS.slice(0, rowCount).map((r, i) => (
            <tr key={r.item} className={cx("fade")} style={d(i * 40)}>
              <ItemCell r={r} /><td className={cx("detail", "muted")}>{r.loc}</td><td className={cx("detail")}>{r.lot}</td><td className={cx("detail")}>{r.exp}</td><Status r={r} /><td className={cx("num")}>{n(r.qty)}</td>
            </tr>))}</tbody>
        </table>
      </div>
    </>
  );
}


function Locations() {
  const items = INVENTORY_LOCATIONS.find((location) => location.name === "Flammables cabinet 1")?.rows ?? [];
  const expiring = items.filter((row) => STATUS[ROWS.indexOf(row)] === "exp").length;
  return (
    <>
      <Toolbar title="Locations" count={`${INVENTORY_AREA_COUNT} AREAS`} />
      <div className={cx("split")}>
        <ul className={cx("tree")}>
          {INVENTORY_LOCATION_TREE.map(({ name, depth, path, count }, i) => (
            <li key={path} className={`${cx("fade")} ${path === "Flammables cabinet 1" ? cx("sel") : ""}`} style={{ ...d(i * 60), paddingLeft: 8 + depth * 16 }}>
              {depth === 0 ? <IconChevronDown size={12} stroke={1.5} aria-hidden="true" /> : <IconMapPin size={12} stroke={1.5} aria-hidden="true" />}{name} · {count}
            </li>))}
        </ul>
        <div className={cx("scrollX")}>
          <div className={cx("lbl")} style={{ marginBottom: 8 }}>Flammables cabinet 1 · {items.length} items · {expiring} expiring soon</div>
          <table className={cx("tbl")}>
            <thead><tr><th>Item</th><th className={cx("detail")}>Lot</th><th className={cx("detail")}>Expiry</th><th>Status</th><th className={cx("num")}>On hand</th></tr></thead>
            <tbody>{items.map((r, i) => (
              <tr key={r.item} className={cx("fade")} style={d(700 + i * 80)}><ItemCell r={r} /><td className={cx("detail")}>{r.lot}</td><td className={cx("detail")}>{r.exp}</td><Status r={r} /><td className={cx("num")}>{r.qty}</td></tr>))}</tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function ExpTable({ label, rows, amber, delay }: { label: string; rows: [Row, string][]; amber?: boolean; delay: number }) {
  return (
    <div className={cx("scrollX")}>
      <div className={cx("grp")}>{label}</div>
      <table className={cx("tbl")}>
        <thead><tr><th>Item</th><th className={cx("detail")}>Location</th><th className={cx("detail")}>Lot</th><th className={cx("detail")}>Expiry</th><th>Status</th><th className={cx("num")}>On hand</th><th className={cx("detail", "num")}>Expires in</th></tr></thead>
        <tbody>{rows.map(([r, t], i) => (
          <tr key={r.item} className={cx("fade")} style={d(delay + i * 80)}><ItemCell r={r} /><td className={cx("detail", "muted")}>{r.loc}</td><td className={cx("detail")}>{r.lot}</td><td className={cx("detail")}>{r.exp}</td><Status r={r} /><td className={cx("num")}>{r.qty}</td><td className={cx("detail", "num", ...(amber ? ["amber"] : ["muted"]))}>{t}</td></tr>))}</tbody>
      </table>
    </div>
  );
}
function Expiring() {
  return (
    <>
      <Toolbar title="Expiring" count="NEXT 12 MONTHS" />
      <ExpTable label="Next 30 days" amber rows={[[R(1), "16 days"], [R(3), "27 days"]]} delay={100} />
      <ExpTable label="Next 12 months" rows={INVENTORY_NEXT_YEAR_ROWS.map((row): [Row, string] => [row, row === INVENTORY_PREPREG_ROW ? "3 months" : row === R(6) ? "4 months" : "9 months"])} delay={300} />
      <div className={cx("alert", "fade")} style={d(500)}>
        <IconBell size={16} stroke={1.5} aria-hidden="true" />2 items expire in the next 30 days
        <span className={cx("chips")}>{["APP", "EMAIL", "SLACK"].map((t, i) => <span key={t} className={cx("chip", "fade")} style={d(650 + i * 100)}>{t}</span>)}</span>
      </div>
    </>
  );
}

function LowTable({ label, rows, low }: { label: string; rows: Row[]; low?: boolean }) {
  return (
    <div className={cx("scrollX")}>
      <div className={cx("grp")}>{label}</div>
      <table className={cx("tbl")}>
        <thead><tr><th>Item</th><th className={cx("detail")}>Location</th><th>Status</th><th className={cx("num")}>On hand / Min</th></tr></thead>
        <tbody>{rows.map((r) => {
          const p = Math.min(100, (r.qty / Math.max(r.qty, r.min)) * 100);
          return (
            <tr key={r.item}><ItemCell r={r} /><td className={cx("detail", "muted")}>{r.loc}</td><Status r={r} />
              <td className={cx("num", "levelCell")}><span className={cx(low ? "amber" : "muted")}>{r.qty}</span> / {r.min}<span className={cx("meter", ...(low ? [] : ["meterOk"]))} aria-hidden="true"><i style={{ width: `${low ? p : 100}%` }} />{low ? <b style={{ left: `${p}%`, right: 0 }} /> : <b style={{ left: `${(r.min / r.qty) * 100}%`, right: 0 }} />}</span></td></tr>
          );
        })}</tbody>
      </table>
    </div>
  );
}
function LowStock() {
  return (
    <>
      <Toolbar title="Low stock" count="4 TO WATCH" />
      <LowTable label="Below minimum" rows={[R(2), R(6)]} low />
      <LowTable label="Close to minimum" rows={[R(10), R(8)]} />
    </>
  );
}

function SearchView() {
  const [k, setK] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setK((x) => (x >= Q.length ? x : x + 1)), 60);
    return () => window.clearInterval(t);
  }, []);
  const done = k >= Q.length;
  return (
    <>
      <div className={cx("search")}><IconSearch size={16} stroke={1.5} aria-hidden="true" />{Q.slice(0, k)}<span className={cx("caret")} /></div>
      <div className={cx("scrollX")}>
        <table className={cx("tbl")}>
          <thead><tr><th>Item</th><th className={cx("detail")}>Location</th><th className={cx("detail")}>Lot</th><th className={cx("detail")}>Expiry</th><th>Status</th><th className={cx("num")}>On hand</th></tr></thead>
          <tbody>{(done ? INVENTORY_SEARCH_ROWS : ROWS.slice(0, 4)).map((x) => (
            <tr key={x.item + done} className={cx("fade")}><ItemCell r={x} />
              <td className={cx("detail")}>{done ? <span className={cx("hl")}>{x.loc}</span> : <span className={cx("muted")}>{x.loc}</span>}</td>
              <td className={cx("detail")}>{done ? <span className={cx("hl")}>{x.lot}</span> : x.lot}</td><td className={cx("detail")}>{done ? <span className={cx("hl")}>{x.exp}</span> : x.exp}</td><Status r={x} /><td className={cx("num")}>{n(x.qty)}</td></tr>))}</tbody>
        </table>
      </div>
      <div className={cx("fade")} style={d(500)}>
        <div className={cx("grp")}>Recent searches</div>
        <div className={cx("chips")} style={{ marginLeft: 0 }}>{["Fetal bovine serum", "Freezer B / Shelf 2", "LT-23118"].map((x) => <span key={x} className={cx("chip")}>{x}</span>)}</div>
      </div>
      <div className={cx("slack", "fade")} style={d(700)}>
        <span><strong>Lee Jordan:</strong> @Sanyya where's the Loctite 4011 medical adhesive, 20g?</span>
        <span className={cx("fade")} style={d(1000)}><strong>Sanyya:</strong> Flammables cabinet 1. 6 on hand, lot LT-23118, expires Dec 9.</span>
      </div>
    </>
  );
}

type V = { name: string; icon: ReactNode; title: string; body: string; S: () => ReactNode };
const ic = { size: 20, stroke: 1.5, "aria-hidden": true } as const;
const VIEWS: V[] = [
  { name: "All stock", icon: <IconPackage {...ic} />, title: "Everything you have, in one place.", body: "Every item, with where it is, its lot and expiry, and how many are on hand.", S: AllStock },
  { name: "Locations", icon: <IconMapPin {...ic} />, title: "Know exactly where everything is.", body: "Rooms, cabinets, shelves and bins. Every item is put away somewhere specific.", S: Locations },
  { name: "Expiring", icon: <IconClockHour4 {...ic} />, title: "Use it before it expires.", body: "Lot and expiry are tracked from the moment it's received, and you're alerted before anything goes out of date.", S: Expiring },
  { name: "Low stock", icon: <IconAlertTriangle {...ic} />, title: "Know before you run out.", body: "Set a minimum for each item. Sanyya tells you when you get close, in the app, by email and in Slack.", S: LowStock },
  { name: "Search", icon: <IconSearch {...ic} />, title: "Ask once, find it anywhere.", body: "Search by name, vendor, lot or location. Or just ask Sanyya in Slack.", S: SearchView },
];

const FOOT_TAIL = `${ROWS.length} items · ${INVENTORY_LOCATIONS.length} locations · 2 expiring · 2 low`;
const Foot = ({ shown }: { shown?: number }) => <><span>{shown ? `${Math.min(shown, ROWS.length)} shown · ` : ""}{FOOT_TAIL}</span><span className={cx("sync")}><span className={cx("pulse")} />Synced from receiving · just now</span></>;
const toApp = (v: V): AppView => ({ name: v.name, icon: v.icon, title: v.title, body: v.body, render: () => <v.S /> });

function phoneRow(row: Row, expiry = false): PhoneStockRow {
  return { item: row.item, detail: expiry ? `Exp ${row.exp} · ${row.loc}` : row.loc, qty: row.qty, status: STATUS[ROWS.indexOf(row)] ?? "in" };
}

function PhoneSearchView() {
  const [typed, setTyped] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setTyped((value) => Math.min(Q.length, value + 1)), 60);
    return () => window.clearInterval(timer);
  }, []);
  return <InventoryPhoneScreen title="Search" query={Q.slice(0, typed) || " "}
    groups={[{ rows: (typed >= Q.length ? INVENTORY_SEARCH_ROWS : ROWS.slice(0, 4)).map((row) => phoneRow(row)) }]}
    notes={["Recent searches", "Fetal bovine serum · Freezer B / Shelf 2 · LT-23118", "Lee Jordan: @Sanyya where's the Loctite 4011 medical adhesive, 20g?", "Sanyya: Flammables cabinet 1. 6 on hand, lot LT-23118, expires Dec 9."]} />;
}

function PhoneInventoryView({ name }: { name: string }) {
  if (name === "Search") return <PhoneSearchView />;
  let groups: PhoneStockGroup[] = [{ rows: ROWS.map((row) => phoneRow(row)) }];
  let notes: string[] = [];
  if (name === "Locations") {
    groups = INVENTORY_LOCATIONS.map((location) => ({ title: `${location.name} · ${location.rows.length} ${location.rows.length === 1 ? "item" : "items"}`, rows: location.rows.map((row) => phoneRow(row)) }));
    notes = [`${INVENTORY_AREA_COUNT} areas · ${ROWS.length} items · 2 expiring soon`];
  } else if (name === "Expiring") {
    groups = [
      { title: "Next 30 days", rows: [R(1), R(3)].map((row) => phoneRow(row, true)) },
      { title: "Next 12 months", rows: INVENTORY_NEXT_YEAR_ROWS.map((row) => phoneRow(row, true)) },
    ];
    notes = ["2 items expire in the next 30 days", "APP · EMAIL · SLACK"];
  } else if (name === "Low stock") {
    groups = [
      { title: "Below minimum", rows: [R(2), R(6)].map((row) => ({ ...phoneRow(row), detail: `${row.loc} · Min ${row.min}` })) },
      { title: "Close to minimum", rows: [R(10), R(8)].map((row) => ({ ...phoneRow(row), detail: `${row.loc} · Min ${row.min}` })) },
    ];
  }
  return <InventoryPhoneScreen title={name} groups={groups} notes={notes} />;
}

export function InventoryWindow({ mode = "pinned", rowCount = 8 }: { mode?: "pinned" | "static"; rowCount?: number }) {
  if (mode === "static") {
    const first = VIEWS[0] as V;
    return <AppWindow mode="static" variant="embedded" rail={VIEWS.map((v) => v.icon)} foot={<Foot shown={rowCount} />}
      views={[{ ...toApp(first), render: () => <AllStock rowCount={rowCount} /> }]} />;
  }
  return <AppWindow label="Inventory views" accentTabs views={VIEWS.map(toApp)} foot={<Foot />} stacked={["All stock", "Expiring", "Search"]} />;
}

export function InventoryHero() {
  const mobile = useMediaQuery("(max-width: 767px)", false);
  return (
    <PageHero title="Inventory that starts with what actually arrived." label="How inventory works" mobileLayout="inventory"
      subline={mobile ? "Every item, with where it is, its lot and expiry, and how many are on hand." : null}>
      {mobile ? <div className={heroClasses["phone"]}><Phone style={{ height: "min(520px, 68svh)", maxWidth: "100%" }}><PhoneInventoryView name="All stock" /></Phone></div> : <InventoryWindow />}
    </PageHero>
  );
}

export function InventoryStatesCarousel() {
  const mobile = useMediaQuery("(max-width: 767px)", false);
  if (!mobile) return null;
  return <Section><InventoryCarousel label="Inventory views" views={VIEWS.filter((view) => view.name !== "All stock").map((view) => ({ name: view.name, title: view.title, body: view.body, render: () => <PhoneInventoryView name={view.name} /> }))} /></Section>;
}
