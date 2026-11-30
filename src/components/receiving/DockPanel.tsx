import { useEffect, useState, type ReactNode } from "react";
import { useMediaQuery, useReducedMotion } from "@mantine/hooks";
import { IconCamera, IconCheck, IconChevronDown, IconFileText, IconMapPin, IconPackage, IconTemperature, IconTag } from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import { PinnedPhoneSteps, type PhoneStep } from "@/components/PinnedPhoneSteps";
import raw from "./DockPanel.module.css";

const c = raw as Record<string, string>;
const cx = (...k: (string | false)[]) => k.filter(Boolean).map((n) => c[n as string] ?? "").join(" ");

/** ms since mount; frozen at the end state with reduced motion. */
export function useClock() {
  const reducedMotion = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)", false);
  const reduced = reducedMotion || mobile;
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const s = performance.now();
    const id = window.setInterval(() => { const e = performance.now() - s; setT(e); if (e > 5000) window.clearInterval(id); }, 30);
    return () => window.clearInterval(id);
  }, [reduced]);
  return reduced ? 1e9 : t;
}

function Screen({ children, button, cls, foot }: { children: ReactNode; button: ReactNode; cls?: string; foot?: ReactNode }) {
  return (
    <div className={cx("scr", cls ?? false)}>
      <div className={cx("appHead")}><span className={cx("mono")}>RCV-00418 · Uline · 4 lines</span></div>
      <div className={cx("scrBody")}>{children}</div>
      <div className={cx("foot")}>{foot}<div className={cx("btn")}>{button}</div></div>
    </div>
  );
}

const LINES = [
  { n: "Nitrile gloves, M", q: "20/20", meta: "Lot NG-4471 · Exp 2028-03", short: false },
  { n: "150mm silicon wafers", q: "300/300", meta: "No lot · No expiry", short: false },
  { n: "Harmonic drive gearbox, 50:1", q: "3/4", meta: "No lot · No expiry", short: true },
  { n: "Loctite 4011 medical adhesive, 20g × 10", q: "10/10", meta: "Lot LA-5530 · Exp 2027-04", short: false },
];
function LinesScreen() {
  const t = useClock();
  return (
    <Screen button="Next: photos">
      <h3 className={cx("title")} style={{ margin: 0 }}>Check lines</h3>
      {LINES.map((l, i) => {
        const on = t > 300 + i * 350;
        return (
          <div key={l.n} className={cx("card")}>
            <span className={cx("box", on && !l.short && "boxOn", on && l.short && "boxShort")}>{on && !l.short && <IconCheck size={13} stroke={2} aria-hidden="true" />}</span>
            <span className={cx("cardText")}>
              <span className={cx("row")}><span>{l.n}</span><span className={cx("mono")}>{l.q}</span></span>
              <span className={cx("mono", "muted")}>{l.meta}</span>
              {l.short && on && <span className={cx("amberChip")}>SHORT 1</span>}
            </span>
          </div>
        );
      })}
      <div className={cx("progress")}><span className={cx("mono", "muted")}>{t > 1400 ? "3 of 4 lines match" : "Checking…"}</span><span className={cx("bar")}><span style={{ width: t > 1400 ? "75%" : "0%" }} /></span></div>
    </Screen>
  );
}

function BoxFront() { return <svg viewBox="0 0 60 60" className={cx("ill")} role="img" aria-label="Front of a delivery box"><rect x="10" y="16" width="40" height="32" rx="2" /><path d="M10 26h40M30 16v10" /></svg>; }
function Dent() { return <svg viewBox="0 0 60 60" className={cx("ill")} role="img" aria-label="Dented corner of a delivery box"><path d="M12 48V20l8-6h28v34z" /><path d="M40 14l-6 8 4 4" stroke="#F2A93B" /></svg>; }
const PHOTOS: [string, ReactNode][] = [
  ["Box front", <BoxFront key="a" />],
  ["Label", <IconTag key="b" size={34} stroke={1.5} aria-hidden="true" />],
  ["Dented corner", <Dent key="c" />],
  ["Packing slip", <IconFileText key="d" size={34} stroke={1.5} aria-hidden="true" />],
];
function PhotosScreen() {
  const t = useClock();
  return (
    <Screen button="Next: temperature">
      <h3 className={cx("title")} style={{ margin: 0 }}>Photos</h3>
      <div className={cx("photos")}>
        {PHOTOS.map(([l, ill], i) => (
          <span key={l} className={cx("ph", t > 150 + i * 150 && "pop")}>{ill}<span className={cx("phLbl", "mono")}>{l}</span></span>
        ))}
      </div>
      <div className={cx("addPh")}><IconCamera size={18} stroke={1.5} aria-hidden="true" />Add photo</div>
      <div className={cx("mono", "muted")}>Attached to RCV-00418 · Harmonic drive gearbox, 50:1</div>
      <div className={cx("timeline")}>{["10:41", "10:41", "10:42", "10:42"].map((x, i) => <span key={i} className={cx("tl", t > 150 + i * 150 && "tlOn")}><span className={cx("tlDot")} /><span className={cx("mono")}>{x}</span></span>)}</div>
    </Screen>
  );
}

function TempScreen() {
  const t = useClock();
  return (
    <Screen button="Next: flag" foot={<div className={cx("meta")}><span className={cx("avatar")}>OW</span>Logged 10:41 by Oliver Wood</div>}>
      <h3 className={cx("title")} style={{ margin: 0 }}>Temperature</h3>
      <div className={cx("mono", "muted")}>Loctite 4011 medical adhesive · store 2–8°C</div>
      <div className={cx("reading")}><IconTemperature size={30} stroke={1.5} aria-hidden="true" />4.6°C</div>
      <div className={cx("range")}><span className={cx("band")} /><span className={cx("marker")} style={{ left: t > 100 ? "31.1%" : "0%" }} /></div>
      <div className={cx("ticks", "mono", "muted")}><span style={{ left: "16.67%" }}>2°</span><span style={{ left: "50%" }}>8°C</span></div>
      <span className={cx("inRange")} style={{ opacity: t > 750 ? 1 : 0 }}><IconCheck size={12} stroke={1.5} aria-hidden="true" /> IN RANGE</span>
      <div className={cx("mono", "muted")}>Required 2 to 8°C</div>
    </Screen>
  );
}

function FlagScreen() {
  const t = useClock();
  const note = "1 missing from box. Packing slip says 4, box has 3.";
  return (
    <Screen button="Save flag" foot={<div className={cx("meta")}><span className={cx("avatar")}>OW</span>Flagged by Oliver Wood · 10:42</div>}>
      <h3 className={cx("title")} style={{ margin: 0 }}>Flag an issue</h3>
      <div className={cx("tags")}>{["SHORT", "OVER", "DAMAGED", "WRONG ITEM"].map((x) => <span key={x} className={cx("tag", x === "SHORT" && t > 150 && "tagOn")}>{x}</span>)}</div>
      <div>Harmonic drive gearbox, 50:1 · <span className={cx("mono", "muted")}>3 of 4</span></div>
      <div className={cx("lbl")}>NOTE</div>
      <div className={cx("field", "mono")} style={{ minHeight: 120, alignItems: "flex-start", padding: "12px", lineHeight: 1.5 }}>{note.slice(0, Math.max(0, Math.floor((t - 500) / 30)))}</div>
      <div className={cx("lbl")}>PHOTO</div>
      <span className={cx("ph", t > 400 && "pop")} style={{ width: "100%", height: 120, aspectRatio: "auto", flex: "none" }}><IconPackage size={30} stroke={1.5} aria-hidden="true" /><span className={cx("dot")} /></span>
    </Screen>
  );
}

const PUT = [["Nitrile gloves, M", "Clean room / Shelf 1", "20 · NG-4471 · 2028-03"], ["150mm silicon wafers", "Wafer storage / Shelf 1", "300 · no lot"], ["Harmonic drive gearbox, 50:1", "Robotics bay / Drawer 2", "3 of 4 · 1 short"], ["Loctite 4011 medical adhesive, 20g × 10", "Fridge 1 / Shelf 2", "10 · LA-5530 · 2027-04"]] as const;
const OPTS = ["Clean room / Shelf 1", "Wafer storage / Shelf 1", "Robotics bay / Drawer 2", "Fridge 1 / Shelf 2", "Warehouse A / Rack 3"];
function PutAwayScreen() {
  const t = useClock();
  const open = t > 300 && t < 1200;
  const filled = (i: number) => (i === 0 ? t >= 1200 : t >= 1400 + i * 250);
  const received = t >= 2300;
  return (
    <Screen cls="putScr" foot={<div className={cx("toast", t >= 2700 && "toastOn")}><IconCheck size={14} stroke={1.5} aria-hidden="true" />Inventory updated · 4 items</div>} button={received ? <><IconCheck size={16} stroke={1.5} aria-hidden="true" /> Received</> : "Confirm receipt"}>
      <h3 className={cx("title")} style={{ margin: 0 }}>Put away</h3>
      <div className={cx("toggleRow")}><span>Same location for all lines</span><span className={cx("toggle")}><span /></span></div>
      {PUT.map(([n, loc, meta], i) => (
        <div key={n} className={cx("putRow")}>
          <div><div>{n}</div><div className={cx("mono", "muted")} style={{ fontSize: 12, marginTop: 2 }}>{meta}</div></div>
          <div className={cx("selWrap")}>
            <div className={cx("select", i === 0 && open && "selFocus")}><IconMapPin size={15} stroke={1.5} aria-hidden="true" /><span className={cx(!filled(i) && "muted")}>{filled(i) ? loc : "Choose location"}</span><IconChevronDown size={14} stroke={1.5} style={{ marginLeft: "auto" }} aria-hidden="true" /></div>
            {i === 0 && open && <div className={cx("dd")}>{OPTS.map((o, k) => <div key={o} className={cx("opt", k === 0 && t > 800 && "optHi")}><IconMapPin size={14} stroke={1.5} aria-hidden="true" />{o}</div>)}</div>}
          </div>
        </div>
      ))}
      <div className={cx("muted")} style={{ fontSize: 14 }}>+ New location</div>
      <div className={cx("mono", "muted")} style={{ fontSize: 12 }}>4 lines · 4 locations · <span style={{ color: "#F2A93B" }}>1 flag</span></div>
    </Screen>
  );
}

const STEPS: PhoneStep[] = [
  { name: "Lines", h: "Check every line.", b: "Quantity, lot and expiry on each line, checked against what was ordered.", S: LinesScreen },
  { name: "Photos", h: "Photograph what arrived.", b: "Photos stay on the receipt, ready to back up a damage or missing-item report.", S: PhotosScreen },
  { name: "Temperature", h: "Log the cold chain.", b: "Record the reading for anything that has to stay cold, checked against the required range.", S: TempScreen },
  { name: "Flag", h: "Flag it at the door.", b: "Mark it short, over, damaged or wrong while it's still on the dock.", S: FlagScreen },
  { name: "Put away", h: "Put it away.", b: "Pick a location for each line or the whole delivery, or add one on the spot. Confirm, and it's in inventory.", S: PutAwayScreen, link: { to: "/inventory", label: "See how inventory works" } },
];

export function DockPanel() {
  return (
    <Section id="dock">
      <SectionHeader title="Everything that happens at the dock." body="Check each line, photograph what arrived, log temperature, flag problems and put it away, all in one pass on your phone." />
      <SectionContent><PinnedPhoneSteps steps={STEPS} side="right" accentBar mobileTabs analyticsDemo="receiving_dock" /></SectionContent>
    </Section>
  );
}
