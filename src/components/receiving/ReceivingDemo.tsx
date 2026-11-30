import { Fragment, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { UnstyledButton } from "@mantine/core";
import { useMediaQuery, useReducedMotion } from "@mantine/hooks";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { IconAntennaBars5, IconBattery3, IconCheck, IconChevronDown, IconFileText, IconPencil, IconWifi } from "@tabler/icons-react";
import raw from "./ReceivingDemo.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

const BEATS = [
  { label: "01 / SNAP", title: "Snap the slip. Skip the typing.", body: "Point the app at any packing slip. That's the whole job at the door." },
  { label: "02 / READ", title: "Every field, read for you.", body: "Every vendor formats its slips differently. Sanyya's AI already knows where each one puts what." },
  { label: "03 / MATCH", title: "Matched to the order behind it.", body: "Connected to your ERP or card platform, each receipt links to its PO or card transaction automatically." },
  { label: "04 / PUT AWAY", title: "Put it away as you check it in.", body: "Set a location for each line or the whole delivery. Lot and expiry carry over, and you can adjust them on the spot." },
  { label: "05 / RECEIVED", title: "Received. Inventory updated.", body: "The moment you confirm, on-hand counts, locations, lots and expiry dates are live in inventory." },
] as const;

const SLIP = [["Hard-Shell 96-Well PCR Plates", "5"], ["10x Tris/Glycine/SDS Buffer", "10"], ["Microseal 'B' PCR Seals", "4"], ["Precision Plus Protein Std", "2"], ["iScript RT Supermix", "1"]] as const;
const ITEMS = [["Hard-Shell 96-Well PCR Plates", "5 Pack"], ["10x Tris/Glycine/SDS Buffer", "10 L"], ["Microseal 'B' PCR Seals", "4 Pack"], ["Precision Plus Protein Standards", "2 Vial"], ["iScript RT Supermix", "1 Kit"]] as const;
const FIELDS = [["PO REFERENCE", "PO-2026-004"], ["VENDOR", "Bio-Rad Laboratories"], ["PACKING SLIP #", "PS-2026-004"]] as const;

function SnapScreen() {
  return (
    <>
      <div className={cx("cam")}>
        <div className={cx("slipBox")}>
          <div className={cx("floor")} aria-hidden="true" />
          <div className={cx("hint")}>Align packing slip within frame</div>
          <div className={cx("slip")}>
            <div className={cx("slipHead")}>Bio-Rad Laboratories · PACKING SLIP</div>
            {SLIP.map(([n, q]) => <div key={n} className={cx("slipRow")}><span>{n}</span><span>{q}</span></div>)}
          </div>
          <div className={cx("brackets")}>
            <span className={cx("corner", "tl")} /><span className={cx("corner", "tr")} /><span className={cx("corner", "bl")} /><span className={cx("corner", "br")} />
          </div>
        </div>
      </div>
      <div className={cx("shutter")} />
    </>
  );
}

function ReadScreen() {
  const rows: string[] = [FIELDS[1][1], FIELDS[0][1], FIELDS[2][1], ...SLIP.map(([n, q]) => `${n}|${q}`)];
  return (
    <>
      <div className={cx("center", "upPhase")}>
        <IconFileText size="5.6em" stroke={1.5} color="#F4F3F7" aria-hidden="true" />
        <div className={cx("bar")}><div className={cx("fill")} /></div>
        <div className={cx("status", "mono")}>Uploading…</div>
      </div>
      <div className={cx("readPhase")}>
        <div className={cx("status", "mono")}>Reading line items…</div>
        <div className={cx("slip", "readSlip")}>
          {rows.map((r, i) => {
            const [a, b] = r.split("|");
            return <div key={r} className={cx("slipRow", "hl")} style={{ animationDelay: `calc(${800 + i * 230}ms * var(--sy-demo-anim-scale, 1))` }}><span>{a}</span>{b && <span>{b}</span>}</div>;
          })}
        </div>
      </div>
    </>
  );
}

function MatchScreen() {
  return (
    <>
      <div className={cx("mHead")}><IconCheck size="1.6em" stroke={1.5} aria-hidden="true" />Linked to PO</div>
      <div style={{ display: "flex", gap: "0.8em", alignItems: "center", margin: "0.8em 0 1em" }}>
        <span className={cx("chip")}>PO LINKED</span><span className={cx("mono")} style={{ fontSize: "1.1em", color: "var(--sy-muted)" }}>5 items extracted</span>
      </div>
      {FIELDS.map(([k, v]) => <div key={k} className={cx("field")}><span className={cx("lbl")}>{k}</span><span className={cx("mono")}>{v}</span></div>)}
      <div className={cx("lbl")} style={{ marginTop: "1.4em", marginBottom: "0.2em" }}>LINE ITEMS (5)</div>
      {ITEMS.map(([n, q], i) => <div key={n} className={cx("item")} style={{ animationDelay: `calc(${300 + i * 350}ms * var(--sy-demo-anim-scale, 1))` }}><span>{n}</span><span className={cx("mono")}>{q}</span></div>)}
      <div className={cx("btn")}>Confirm &amp; send</div>
    </>
  );
}

const PUT = [["Hard-Shell 96-Well PCR Plates · 5", "Freezer B / Shelf 2"], ["10x Tris/Glycine/SDS Buffer · 10 L", "Cold room / Rack 1"], ["Microseal 'B' PCR Seals · 4", "Lab 2 / Bin A4"]] as const;
const UPDATED = [["+5", "Hard-Shell 96-Well PCR Plates", "Freezer B · Shelf 2"], ["+10 L", "10x Tris/Glycine/SDS Buffer", "Cold room · Rack 1"], ["+4", "Microseal 'B' PCR Seals", "Lab 2 · Bin A4"]] as const;

function PutAwayScreen() {
  return (
    <>
      <div className={cx("lbl")}>PUT AWAY</div>
      <div className={cx("toggleRow")}><span>Same location for all</span><span className={cx("toggle")} aria-hidden="true"><span /></span></div>
      {PUT.map(([n, loc], i) => (
        <div key={n} className={cx("putRow")}>
          <div className={cx("putLine")}>
            <span className={cx("putName")}>{n}</span>
            <span className={cx("locSel", "mono")} style={{ animationDelay: `calc(${300 + i * 600}ms * var(--sy-demo-anim-scale, 1))` }}>{loc}<IconChevronDown size="1.2em" stroke={1.5} aria-hidden="true" /></span>
          </div>
          {i === 0 && <div className={cx("lot", "mono")}>LOT 64412 · EXP 2027-08 <IconPencil size="1.1em" stroke={1.5} aria-hidden="true" /></div>}
        </div>
      ))}
      <div className={cx("newLoc")}>+ New location</div>
    </>
  );
}

function ReceivedScreen() {
  return (
    <>
      <div className={cx("center")}>
        <div className={cx("checkCircle")}><IconCheck size="4.4em" stroke={1.5} aria-hidden="true" /></div>
        <h3 className={cx("recTitle")} style={{ margin: 0 }}>Received</h3>
        <div className={cx("card", "invCard", "mono")}>
          <div className={cx("lbl")}>INVENTORY UPDATED</div>
          {UPDATED.map(([q, n, l]) => <div key={n} className={cx("invRow")}><span className={cx("invQty")}>{q}</span><span className={cx("invText")}><span>{n}</span><span className={cx("invLoc")}>{l}</span></span></div>)}
        </div>
      </div>
      <div className={cx("btn")}>Scan another</div>
    </>
  );
}

export type DemoStep = "snap" | "read" | "match" | "putaway" | "received";
const ALL: DemoStep[] = ["snap", "read", "match", "putaway", "received"];
const SCREENS: Record<DemoStep, () => ReactNode> = { snap: SnapScreen, read: ReadScreen, match: MatchScreen, putaway: PutAwayScreen, received: ReceivedScreen };
const NAME: Record<DemoStep, string> = { snap: "Snap", read: "Read", match: "Match", putaway: "Put away", received: "Received" };
const BEAT: Record<DemoStep, (typeof BEATS)[number]> = { snap: BEATS[0], read: BEATS[1], match: BEATS[2], putaway: BEATS[3], received: BEATS[4] };

/** Mobile hero step durations: 2s per working step, 3.5s held on the last screen (~11.5s per loop). */
export const MOBILE_STEP_MS: Record<DemoStep, number> = { snap: 2000, read: 2000, match: 2000, putaway: 2000, received: 3500 };

export function Phone({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div className={cx("phoneWrap")} style={style} data-sy-demo>
      <span className={cx("btnL", "b1")} /><span className={cx("btnL", "b2")} /><span className={cx("btnL", "b3")} /><span className={cx("btnR")} />
      <div className={cx("phone")}>
        <div className={cx("bezel")}>
          <div className={cx("screen")}>
            <div className={cx("pill")} />
            <div className={cx("sBar")} aria-hidden="true"><span>9:41</span><span className={cx("sIcons")}><IconAntennaBars5 size={14} stroke={1.5} aria-hidden="true" /><IconWifi size={14} stroke={1.5} aria-hidden="true" /><IconBattery3 size={14} stroke={1.5} aria-hidden="true" /></span></div>
            {children}
            <div className={cx("glass")} />
          </div>
        </div>
      </div>
    </div>
  );
}


type Props = { steps?: DemoStep[]; size?: "hero" | "stage"; showCaptions?: boolean; showTabs?: boolean; mode?: "autoplay" | "scroll" };
export type PhoneDemoView = { name: string; title: string; body: string; render: () => ReactNode; label?: string; dur?: number };

/** Compact mobile heroes share the receiving phone, tabs, captions and autoplay clock. */
export function MobilePhoneDemo({ views, label }: { views: PhoneDemoView[]; label: string }) {
  return <AutoDemo views={views} label={label} compact />;
}

/** Autoplaying receiving phone demo: 3s per step, pauses on hover / out of view, no autoplay with reduced motion. */
export function ReceivingDemo(props: Props) {
  const reduced = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)", false);
  if (props.mode === "scroll" && mobile) return <AutoDemo {...props} compact liveCaption analyticsDemo="receiving" />;
  if (props.mode === "scroll") return reduced ? <StaticGrid steps={props.steps ?? ALL} /> : <ScrollDemo steps={props.steps ?? ALL} />;
  if (props.size === "hero") return <HeroDemo steps={props.steps ?? ALL} />;
  return <AutoDemo {...props} analyticsDemo="receiving" />;
}

export const HERO_STEP_MS = 1500;
export const HERO_HOLD_MS = 3000;

/** Home hero: starts once half visible (from step 1), 1.5s per step, holds the last step 3s; reduced motion shows the last screen still. */
function HeroDemo({ steps }: { steps: DemoStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;
  const n = steps.length;
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const completed = useRef(false);
  const [run, setRun] = useState(0);
  const [inView, setInView] = useState(false);
  const [started, setStarted] = useState(false);
  const elapsed = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      const v = !!e?.isIntersecting;
      setInView(v);
      if (v) setStarted((s) => { if (!s) { activeRef.current = 0; setActive(0); setRun((r) => r + 1); elapsed.current = 0; } return true; });
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const shown = reduced ? n - 1 : active;
  const dur = shown === n - 1 ? HERO_HOLD_MS : HERO_STEP_MS;
  const playing = !reduced && started && inView;
  useEffect(() => { elapsed.current = 0; }, [run, active]);
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const t = window.setInterval(() => {
      const now = performance.now();
      elapsed.current += now - last;
      last = now;
      if (elapsed.current >= dur) {
        elapsed.current = 0;
        const next = (activeRef.current + 1) % n;
        activeRef.current = next;
        if (next === n - 1 && !completed.current) {
          completed.current = true;
          window.gtag?.("event", "demo_complete", { demo: "home" });
        }
        setActive(next);
        setRun((r) => r + 1);
      }
    }, 50);
    return () => window.clearInterval(t);
  }, [playing, dur, n]);
  const go = (i: number) => {
    const step = steps[i];
    if (step) window.gtag?.("event", "demo_step_view", { demo: "home", step });
    activeRef.current = i;
    setActive(i);
    setRun((r) => r + 1);
  };
  return (
    <div ref={ref} className={`${cx("demo")} ${playing ? "" : cx("paused")}`} data-size="hero" style={{ ["--sy-demo-step-duration" as string]: `${dur}ms` }}>
      <div>
        <Phone>
          {steps.map((k, i) => {
            const S = SCREENS[k];
            return <div key={i === shown ? `on-${run}` : `off-${i}`} className={cx("layer", ...(i === shown ? ["on"] : []))} aria-hidden={i !== shown}>{i === shown || !reduced ? <S /> : null}</div>;
          })}
        </Phone>
      </div>
      <div className={cx("heroSteps")} role="group" aria-label="Receiving steps">
        {steps.map((k, i) => (
          <Fragment key={k}>
            {i > 0 && <span className={cx("heroDot")} aria-hidden="true">·</span>}
            <UnstyledButton type="button" className={cx("heroStep", ...(i === shown ? ["heroStepOn"] : []))} onClick={() => go(i)} aria-current={i === shown ? "step" : undefined}>
              {NAME[k]}
              <span className={cx("heroTrack")} aria-hidden="true">
                {i === shown && <span key={run} className={`${cx("prog")} ${playing ? cx("run") : ""}`} style={reduced ? { transform: "scaleX(1)" } : undefined} />}
              </span>
            </UnstyledButton>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function StaticGrid({ steps }: { steps: DemoStep[] }) {
  return (
    <div className={cx("staticGrid")}>
      {steps.map((k) => {
        const S = SCREENS[k];
        return (
          <div key={k} className={cx("staticItem")}>
            <div className={cx("staticPhone")}><Phone><div className={cx("layer", "on")}><S /></div></Phone></div>
            <h3 className={cx("capTitle")}>{BEAT[k].title}</h3>
            <p className={cx("capBody")}>{BEAT[k].body}</p>
          </div>
        );
      })}
    </div>
  );
}

/** Scroll-pinned: container progress maps to steps in equal segments; screen animations stay time-based. */
function ScrollDemo({ steps }: { steps: DemoStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = steps.length;
  const [active, setActive] = useState(0);
  const [local, setLocal] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80px", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const x = Math.min(Math.max(p, 0), 0.99999) * n;
    const i = Math.floor(x);
    setActive(i);
    setLocal(x - i);
  });
  const jump = (i: number) => {
    const step = steps[i];
    if (step) window.gtag?.("event", "demo_step_view", { demo: "receiving", step });
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    const span = el.offsetHeight - (window.innerHeight - 80);
    window.scrollTo({ top: top + (span * i) / n + 2, behavior: "smooth" });
  };
  const uid = useId();
  const beat = BEAT[steps[active] ?? "snap"];
  const swap = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.25, ease: "easeOut" as const },
  };
  return (
    <div ref={ref} className={cx("scroller")} style={{ ["--n" as string]: n }}>
      <div className={cx("stick")}>
        <div className={cx("dGrid")}>
        <div className={cx("dBlock")}>
          <div className={cx("dCrumb")} role="group" aria-label="Receiving steps">
            {steps.map((k, i) => (
              <Fragment key={k}>
                {i > 0 && <span className={cx("dCrumbDot")} aria-hidden="true">·</span>}
                <UnstyledButton type="button" onClick={() => jump(i)} aria-current={i === active ? "step" : undefined} aria-label={`Go to ${NAME[k]} step`}
                  className={cx("dCrumbWord", ...(i === active ? ["dCrumbOn"] : i < active ? ["dCrumbDone"] : ["dCrumbNext"]))}>
                  {NAME[k]}
                </UnstyledButton>
              </Fragment>
            ))}
          </div>
          <div className={cx("dCopyStage")} aria-live="polite">
            <AnimatePresence initial={false} mode="sync">
              <motion.div key={active} className={cx("dCopy", "dSwap")} {...swap}>
                <h3 className={cx("dTitle")}>{beat.title}</h3>
                <p className={cx("dText")}>{beat.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className={cx("demo", "scrollDemo")} data-size="stage">
          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`}>
            <Phone>
              {steps.map((k, i) => {
                const S = SCREENS[k];
                return <div key={i === active ? `on-${i}` : `off-${i}`} className={cx("layer", ...(i === active ? ["on"] : []))} aria-hidden={i !== active}><S /></div>;
              })}
            </Phone>
          </div>
          <div className={cx("tabs")} role="tablist" aria-label="Receiving steps">
            {steps.map((k, i) => {
              const on = i === active;
              return (
                <UnstyledButton key={k} type="button" role="tab" id={`${uid}-tab-${i}`} aria-controls={`${uid}-panel`} aria-selected={on}
                  aria-label={BEAT[k].label} tabIndex={on ? 0 : -1} className={cx("tab")} onClick={() => jump(i)}>
                  <span className={cx("tabNum")}>{NAME[k]}</span>
                  <span className={cx("track")}><span className={cx("prog")} style={{ transform: `scaleX(${i < active ? 1 : on ? local : 0})` }} /></span>
                </UnstyledButton>
              );
            })}
          </div>
          <div className={cx("capStack")} aria-live="polite">
            {steps.map((k, i) => (
              <div key={k} className={cx("cap", ...(i === active ? ["capOn"] : []))} aria-hidden={i !== active}>
                <h3 className={cx("capTitle")}>{BEAT[k].title}</h3>
                <p className={cx("capBody")}>{BEAT[k].body}</p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

function AutoDemo({ steps = ALL, size = "stage", showCaptions = true, showTabs = true, views, compact = false, liveCaption = false, label = "Receiving steps", analyticsDemo }: Props & { views?: PhoneDemoView[]; compact?: boolean; liveCaption?: boolean; label?: string; analyticsDemo?: "receiving" }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const stepDuration = compact ? 4000 : 3000;
  const demoViews = views ?? steps.map((step) => ({ name: NAME[step], title: BEAT[step].title, body: BEAT[step].body, label: BEAT[step].label, dur: MOBILE_STEP_MS[step], render: SCREENS[step] }));
  const n = demoViews.length;
  const durations = demoViews.map((v) => (compact ? v.dur ?? stepDuration : stepDuration));
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const completed = useRef(false);
  const [run, setRun] = useState(0);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e?.isIntersecting), { threshold: size === "hero" ? 0 : 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const go = (i: number) => {
    const next = (i + n) % n;
    const step = steps[next];
    if (analyticsDemo && step) window.gtag?.("event", "demo_step_view", { demo: analyticsDemo, step });
    activeRef.current = next;
    setActive(next);
    setRun((r) => r + 1);
    if (compact) setUserPaused(true);
  };
  const auto = !reduced;
  const paused = !inView || hover || userPaused;
  const dur = durations[active] ?? stepDuration;
  const elapsed = useRef(0);
  useEffect(() => { elapsed.current = 0; }, [run, active]);
  useEffect(() => {
    if (!auto || paused) return;
    let last = performance.now();
    const t = window.setInterval(() => {
      const now = performance.now();
      elapsed.current += now - last;
      last = now;
      if (elapsed.current >= dur) {
        elapsed.current = 0;
        const next = (activeRef.current + 1) % n;
        activeRef.current = next;
        if (analyticsDemo && next === n - 1 && !completed.current) {
          completed.current = true;
          window.gtag?.("event", "demo_complete", { demo: analyticsDemo });
        }
        setActive(next);
        setRun((r) => r + 1);
      }
    }, 50);
    return () => window.clearInterval(t);
  }, [auto, paused, n, dur, analyticsDemo]);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const k = (active + d + n) % n;
    go(k); tabs.current[k]?.focus();
  };
  const hov = compact ? {} : { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false) };
  const uid = useId();
  const phone = <Phone>
    {demoViews.map((view, i) => (
      <div key={i === active ? `on-${run}` : `off-${i}`} className={cx("layer", ...(i === active ? ["on"] : []))} aria-hidden={i !== active}>{view.render()}</div>
    ))}
  </Phone>;
  return (
    <div ref={ref} className={`${cx("demo", ...(compact ? ["compact"] : []), ...(liveCaption ? ["live"] : []))} ${paused ? cx("paused") : ""}`} data-size={size} style={{ ["--sy-demo-step-duration" as string]: `${dur}ms`, ...(compact ? { ["--sy-demo-anim-scale" as string]: `${dur / stepDuration}` } : {}) }}>
      <div {...hov} id={`${uid}-panel`} role={showTabs ? "tabpanel" : undefined} aria-labelledby={showTabs ? `${uid}-tab-${active}` : undefined}>
        {compact ? <UnstyledButton component="div" role="button" tabIndex={0} className={cx("phoneControl")}
          aria-label={userPaused ? "Resume phone demo" : "Pause phone demo"} aria-pressed={userPaused}
          onClick={() => setUserPaused((value) => !value)}
          onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setUserPaused((value) => !value); } }}>
          {phone}
        </UnstyledButton> : phone}
      </div>
      {showTabs && (
        <div className={cx("tabs")} role="tablist" aria-label={label} onKeyDown={onKey} {...hov}>
          {demoViews.map((view, i) => {
            const on = i === active;
            return (
              <UnstyledButton key={view.name} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`${uid}-tab-${i}`} aria-controls={`${uid}-panel`}
                aria-selected={on} aria-label={view.label ?? view.name} tabIndex={on ? 0 : -1} className={cx("tab", ...(compact ? [i < active ? "stepDone" : on ? "stepCurrent" : "stepNext"] : []))} onClick={() => go(i)}>
                <span className={cx("tabNum")}>{view.name}</span>
                <span className={cx("track")}>
                  {compact && i < active ? <span className={cx("prog", "stepFilled")} /> : on && <span key={run} className={`${cx("prog")} ${auto ? cx("run") : ""}`} style={!auto ? { transform: "scaleX(1)" } : undefined} />}
                </span>
              </UnstyledButton>
            );
          })}
        </div>
      )}
      {showCaptions && (
        <div className={cx("capStack")} aria-live={compact && !liveCaption ? "off" : "polite"}>
          {demoViews.map((view, i) => {
            if (liveCaption && i !== active) return null;
            return (
              <div key={view.name} className={cx("cap", ...(compact || i === active ? ["capOn"] : []))} aria-hidden={!compact && !liveCaption && i !== active}>
                <h3 className={cx("capTitle")}>{view.title}</h3>
                <p className={cx("capBody")}>{view.body}</p>
              </div>
            );
          })}
        </div>
      )}
      {compact && <div className={cx("pauseLabel")} aria-live="polite">{userPaused ? "Paused" : "\u00a0"}</div>}
    </div>
  );
}
