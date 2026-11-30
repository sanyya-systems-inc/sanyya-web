import { useEffect, useRef, useState } from "react";
import { Grid, Table } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IconCheck, IconChevronDown, IconMapPin, IconPlus } from "@tabler/icons-react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import raw from "./ReceiptToInventory.module.css";

const c = raw as Record<string, string>;
const cx = (...k: (string | false)[]) => k.filter(Boolean).map((n) => c[n as string] ?? "").join(" ");

const LAB_ROWS: readonly (readonly string[])[] = [
  ["Pipette tips, 200µL", "Room 1 / Bin 4", "PT-2210", "2027-11", "140"],
  ["Sample tubes, 1.5mL", "Room 1 / Bin 7", "ST-0937", "2029-01", "600"],
  ["Ethanol 70%, 1L", "Room 2 / Shelf 1", "ET-5521", "2027-06", "12"],
  ["Dry ice pellets, 5kg", "Freezer A", "DI-0102", "—", "3"],
] as const;

export const PUT_AWAY_CYCLE_MS = 3600;
export const PUT_AWAY_MENU_SECONDS = 0.15;
const RESET = 6800;
export type RtiData = { rcv: string; item: string; qty: number; lot: string; exp: string; loc: string; from: number; options: string[]; rows: readonly (readonly string[])[] };
const LAB: RtiData = { rcv: "RCV-00418", item: "Nitrile gloves, M", qty: 5, lot: "NG-4471", exp: "2028-03", loc: "Freezer B / Shelf 2", from: 25, options: ["Room 1 / Bin 4", "Room 1 / Bin 7", "Freezer A / Shelf 1", "Freezer B / Shelf 2", "Cold room / Rack 3"], rows: LAB_ROWS };

/** Loops at 40% visibility: pick location → confirm → arrow → inventory row updates (25 → 30). */
export function ReceiptToInventory({ data: D = LAB }: { data?: RtiData }) {
  const to = D.from + D.qty;
  const OPTIONS = D.options;
  const ROWS = D.rows;
  const pick = Math.max(0, OPTIONS.indexOf(D.loc));
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduced = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)", false) ?? false;
  const still = reduced || mobile;
  const [hover, setHover] = useState(false);
  const [t, setT] = useState(0);
  const [count, setCount] = useState(D.from);
  const clock = useRef(0);

  // One cycle: 400ms delay, ~2.5s sequence, 3s hold, 400ms crossfade back, repeat.
  useEffect(() => {
    if (still) return;
    if (!inView) { clock.current = 0; setT(0); return; }
    if (hover) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      clock.current = (clock.current + now - last) % PUT_AWAY_CYCLE_MS;
      last = now;
      setT(clock.current * 2);
    }, 50);
    return () => window.clearInterval(id);
  }, [inView, hover, still]);

  const phase = still ? 4 : t < 2100 ? 0 : t < 2500 ? 1 : t < 2900 ? 2 : t < 3200 ? 3 : t < RESET ? 4 : 0;
  const live = !still;
  const focus = live && t >= 400 && t < 2100;
  const open = live && t >= 700 && t < 1950;
  const hi = t < 1000 ? -1 : Math.min(pick, Math.floor((t - 1000) / 180));
  const pressed = t >= 1800;
  const glow = live && t >= 2100 && t < 2400;

  useEffect(() => {
    if (still) { setCount(to); return; }
    if (phase < 4) { setCount(D.from); return; }
    const a = animate(D.from, to, { duration: 0.3, ease: "easeOut", onUpdate: (v) => setCount(Math.round(v)) });
    return () => a.stop();
  }, [phase >= 4, still, D.from, to]);

  const done = phase >= 4;
  const fade = { initial: false as const, animate: { opacity: done ? 1 : 0 }, transition: { duration: still ? 0 : 0.2 } };

  return (
    <div ref={ref} className={cx(mobile && "static")} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} role="img" aria-label={mobile ? `Receipt ${D.rcv} line 1, ${D.item}, quantity ${D.qty}, put away to ${D.loc} and confirmed` : `Receipt ${D.rcv} line 1, ${D.item}, quantity ${D.qty}, put away to ${D.loc} and confirmed; inventory on hand goes from ${D.from} to ${to}`}>
      <Grid gutter={mobile ? 16 : 24} aria-hidden="true">
        <Grid.Col span={{ base: 12, md: 5 }}>
          <div className={cx("panel", "left")}>
            <div className={cx("lbl")}>{D.rcv} · LINE 1 OF 3</div>
            <div className={cx("item")}>{D.item}</div>
            <div className={cx("fields")}>
              <div><div className={cx("fk")}>QTY</div><div className={cx("fv")}>{D.qty}</div></div>
              <div><div className={cx("fk")}>LOT</div><div className={cx("fv")}><span className={cx("u")}>{D.lot}</span></div></div>
              <div><div className={cx("fk")}>EXP</div><div className={cx("fv")}><span className={cx("u")}>{D.exp}</span></div></div>
            </div>
            <div>
              <div className={cx("fk")}>PUT AWAY TO</div>
              <div className={cx("selWrap")}>
              <div className={cx("select", glow && "picked", focus && "focus")}>
                <IconMapPin size={16} stroke={1.5} aria-hidden="true" />
                {phase >= 1
                  ? <motion.span key="set" className={cx("u")} initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.1 }}>{D.loc}</motion.span>
                  : <motion.span key="ph" className={cx("ph")} initial={false} animate={{ opacity: 1 }}>Choose location</motion.span>}
                <IconChevronDown size={14} stroke={1.5} className={cx("chev", open && "chevOpen")} aria-hidden="true" />
              </div>
              <AnimatePresence>
                {open && (
                  <motion.div className={cx("dropdown")} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: PUT_AWAY_MENU_SECONDS }}>
                    {OPTIONS.map((o, i) => (
                      <div key={o} className={cx("opt", i === hi && !(i === pick && pressed) && "optHi", i === pick && pressed && "optPress")}>
                        <IconMapPin size={14} stroke={1.5} aria-hidden="true" /><span>{o}</span>
                        {i === pick && pressed && <IconCheck size={14} stroke={1.5} className={cx("optCheck")} aria-hidden="true" />}
                      </div>
                    ))}
                    <div className={cx("divider")} />
                    <div className={cx("opt", "optNew")}><IconPlus size={14} stroke={1.5} aria-hidden="true" /><span>New location</span></div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>
              <div className={cx("newLoc")}>+ New location</div>
            </div>
            <motion.div className={cx("btn")} animate={!still && phase >= 2 ? { scale: [1, 0.98, 1] } : { scale: 1 }} transition={{ duration: still ? 0 : 0.125 }}>
              {phase >= 2 ? <><IconCheck size={16} stroke={1.5} aria-hidden="true" /> Received</> : "Confirm receipt"}
            </motion.div>
          </div>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 7 }} className={cx("rightCol")}>
          <svg className={cx("arrow")} width="24" height="10" viewBox="0 0 24 10" aria-hidden="true">
            <motion.path d="M1 5 H22 M18 1.5 L22 5 L18 8.5" stroke="#6B6878" strokeWidth="1" fill="none"
              initial={false} animate={{ pathLength: still || phase >= 3 ? 1 : 0, opacity: still || phase >= 3 ? 1 : 0 }} transition={{ duration: still ? 0 : phase >= 3 ? 0.15 : 0.2 }} />
          </svg>
          <div className={cx("panel")}>
            <div className={cx("head")}>
              <span className={cx("lbl")}>{mobile ? D.loc : "INVENTORY"}</span>
              <motion.span className={cx("updated")} {...fade}>Updated just now</motion.span>
            </div>
            <div className={cx("tableWrap")}>
              <Table className={cx("table")} withRowBorders verticalSpacing={10} horizontalSpacing={10}>
                <Table.Thead>
                  <Table.Tr><Table.Th>Item</Table.Th><Table.Th>Location</Table.Th><Table.Th>Expiry</Table.Th><Table.Th className={cx("num")}>{mobile ? "Qty" : "On hand"}</Table.Th></Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  <Table.Tr className={cx("receiptRow", done && "rowUpdated")}>
                    <Table.Td>
                      <div>{D.item}</div>
                      <motion.div className={cx("chip")} {...fade}>+{D.qty} · {D.rcv}</motion.div>
                    </Table.Td>
                    <Table.Td><span className={cx("u")}>{D.loc}</span></Table.Td>
                    <Table.Td><span className={cx("u")}>{D.exp}</span></Table.Td>
                    <Table.Td className={cx("num")}>
                      <span className={cx("count", count === to && "countDone")}>{mobile ? D.qty : count}</span>
                    </Table.Td>
                  </Table.Tr>
                  {ROWS.map((r) => (
                    <Table.Tr key={r[0]} className={cx("dim")}>
                      {r.map((v, i) => i === 2 ? null : <Table.Td key={i} className={cx(i === 4 && "num")}>{v}</Table.Td>)}
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </div>
          </div>
        </Grid.Col>
      </Grid>
    </div>
  );
}
