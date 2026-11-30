import { useRef, useState, type ReactNode } from "react";
import { Grid, UnstyledButton } from "@mantine/core";
import { useMediaQuery, useReducedMotion } from "@mantine/hooks";
import { Link } from "@tanstack/react-router";
import { IconArrowRight } from "@tabler/icons-react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Phone } from "@/components/receiving/ReceivingDemo";
import raw from "./PinnedPhoneSteps.module.css";

const c = raw as Record<string, string>;
const cx = (...k: (string | false)[]) => k.filter(Boolean).map((n) => c[n as string] ?? "").join(" ");

export type PhoneStep = { name: string; h: string; b: string; S: () => ReactNode; link?: { to: "/inventory" | "/receiving"; label: string } };

function Copy({ s }: { s: PhoneStep }) {
  return (
    <>
      <h3 className={cx("h")}>{s.h}</h3>
      <p className={cx("b")}>{s.b}</p>
      {s.link && <Link to={s.link.to} className={cx("link")}>{s.link.label} <IconArrowRight size={16} stroke={1.5} aria-hidden="true" /></Link>}
    </>
  );
}

/** Pinned stage: step list + crossfading copy beside a phone; scroll drives the active step. Mobile stacks. */
export function PinnedPhoneSteps({ steps, side = "right", mobileNames = true, accentBar = false, mobileTabs = false, analyticsDemo }: { steps: PhoneStep[]; side?: "right" | "left"; mobileNames?: boolean; accentBar?: boolean; mobileTabs?: boolean; analyticsDemo?: "receiving_dock" }) {
  const mobile = useMediaQuery("(max-width: 61.99em)") ?? false;
  const phoneWidth = useMediaQuery("(max-width: 47.99em)") ?? false;
  const [tab, setTab] = useState(0);
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const n = steps.length;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80px", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(n - 1, Math.max(0, Math.floor(p * n * 0.999)))));
  const trackStep = (i: number) => {
    const step = steps[i];
    if (analyticsDemo && step) window.gtag?.("event", "demo_step_view", { demo: analyticsDemo, step: step.name.toLowerCase().replace(/\s+/g, "_") });
  };

  if (mobileTabs && phoneWidth) {
    const t = steps[tab] ?? steps[0];
    if (!t) return null;
    return (
      <div className={cx("mTabsWrap")}>
        <div className={cx("mTabs")} role="tablist" aria-label="Dock steps">
          {steps.map((st, i) => (
            <button key={st.name} type="button" role="tab" id={`dock-tab-${i}`} aria-controls="dock-tabpanel" aria-selected={i === tab} className={cx("mTab")} onClick={() => { trackStep(i); setTab(i); }}>{st.name}</button>
          ))}
        </div>
        <div role="tabpanel" id="dock-tabpanel" aria-labelledby={`dock-tab-${tab}`} className={cx("mTabPanel")} key={tab}>
          <Copy s={t} />
          <div className={cx("mPhone")} aria-hidden="true"><Phone style={{ height: "auto", width: "85%" }}><div className={cx("layer", "on", "noScale")}><t.S /></div></Phone></div>
        </div>
      </div>
    );
  }

  if (mobile) {
    return (
      <div className={cx("mStack")}>
        {steps.map((s) => (
          <div key={s.h}>
            {mobileNames && <><div className={cx("name", "nameOn")}>{s.name}</div><div style={{ height: 16 }} /></>}
            <Copy s={s} />
            <div className={cx("mPhone")} aria-hidden="true"><Phone style={{ height: "auto", width: "85%" }}><div className={cx("layer", "on", "noScale")}><s.S /></div></Phone></div>
          </div>
        ))}
      </div>
    );
  }

  const go = (i: number) => {
    trackStep(i);
    const el = ref.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    const span = el.offsetHeight - (window.innerHeight - 80);
    window.scrollTo({ top: top + ((i + 0.5) / n) * span, behavior: reduced ? "auto" : "smooth" });
  };
  const s = steps[active] ?? steps[0];
  if (!s) return null;
  const fade = reduced ? 0 : 0.25;

  const text = (
    <Grid.Col span={5} offset={1} order={side === "left" ? 2 : 1} className={cx("col")}>
      <div className={cx("list")}>
        <div className={cx("track")}><motion.div className={cx("fill")} style={{ scaleY: scrollYProgress }} /></div>
        <ol className={cx("names")}>
          {steps.map((st, i) => (
            <li key={st.name}><UnstyledButton type="button" className={cx("name", i === active && "nameOn", i === active && accentBar && "nameBar")} onClick={() => go(i)} aria-current={i === active ? "step" : undefined}>{st.name}</UnstyledButton></li>
          ))}
        </ol>
      </div>
      <div className={cx("copyWrap")} aria-live="polite">
        <motion.div key={active} initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: fade }}><Copy s={s} /></motion.div>
      </div>
    </Grid.Col>
  );
  const phone = (
    <Grid.Col span={6} order={side === "left" ? 1 : 2} className={cx("col", "phoneCol")}>
      <div aria-hidden="true">
        <Phone style={{ height: "min(800px, calc(100svh - 140px))" }}>
          {steps.map((st, i) => (
            <div key={i === active ? `on-${i}` : `off-${i}`} className={cx("layer", i === active && "on")}>{i === active ? <st.S /> : null}</div>
          ))}
        </Phone>
      </div>
    </Grid.Col>
  );
  return (
    <div ref={ref} className={cx("pinRegion")} style={{ height: `calc(100svh + ${n * 50}svh)` }}>
      <div className={cx("stage")}>
        <Grid gutter={0} style={{ width: "100%", overflow: "visible" }} styles={{ inner: { overflow: "visible" } }} align="center">{text}{phone}</Grid>
      </div>
    </div>
  );
}
