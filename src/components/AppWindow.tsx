import { useId, useRef, useState, type ReactNode } from "react";
import { UnstyledButton } from "@mantine/core";
import { useMediaQuery, useReducedMotion } from "@mantine/hooks";
import { useMotionValueEvent, useScroll } from "framer-motion";
import mark from "@/assets/sanyya-mark-gradient-2.png.asset.json";
import raw from "./AppWindow.module.css";

const c = raw as Record<string, string>;
/** Class helper for the shared app-window stylesheet (tables, chips, toolbars, fades). */
export const aw = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");
export const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export type AppView = { name: string; icon: ReactNode; title: string; body: string; render: () => ReactNode; /** Rail icon to light for this view. */ railOn?: number };
type Variant = "embedded" | "fit" | "stage" | "wide" | "bill";
export type AppWindowProps = {
  views: AppView[];
  /** Rail icons; defaults to the views' icons. */
  rail?: ReactNode[];
  /** Which rail icon is lit; defaults to the active view. */
  railOn?: number;
  foot?: ReactNode;
  mode?: "pinned" | "static";
  variant?: Variant;
  /** View names shown in the stacked (reduced-motion / mobile) version; defaults to all. */
  stacked?: string[];
  stackOnMobile?: boolean;
  label?: string;
  /** Tooltip labels for the rail icons. */
  railLabels?: string[];
  /** Active tab progress bar uses the accent. */
  accentTabs?: boolean;
};

function Frame({ views, rail, railOn, railLabels, foot, active, only, panelId }: AppWindowProps & { active: number; only?: boolean; panelId?: string }) {
  const icons = rail ?? views.map((v) => v.icon);
  const lit = views[active]?.railOn ?? railOn ?? active;
  return (
    <div className={aw("glow")}><div className={aw("win")} id={panelId} role={panelId ? "tabpanel" : undefined}>
      <div className={aw("bar")} aria-hidden="true"><span className={aw("dots")}><span /><span /><span /></span><span className={aw("url")} /></div>
      <div className={aw("body")}>
        <nav className={aw("rail")} aria-hidden="true"><img src={mark.url} alt="" width={20} height={20} className={aw("logo")} /><span className={aw("railDiv")} />{icons.map((ic, i) => <span key={i} data-on={i === lit} title={railLabels?.[i]}>{ic}</span>)}</nav>
        <div className={aw("main")}>
          {views.map((v, i) => (only && i !== active) ? null : (
            <div key={i === active ? `on-${i}` : `off-${i}`} className={aw("view")} data-on={i === active} aria-hidden={i !== active}>{v.render()}</div>
          ))}
          {foot && <div className={aw("foot")}>{foot}</div>}
        </div>
      </div>
    </div></div>
  );
}

function Pinned(p: AppWindowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const N = p.views.length;
  const [active, setActive] = useState(0);
  const [local, setLocal] = useState(0);
  const pin = p.variant === "stage" ? 88 : 96;
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${pin}px`, "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const x = Math.min(Math.max(v, 0), 0.99999) * N;
    setActive(Math.floor(x)); setLocal(x - Math.floor(x));
  });
  const jump = (i: number) => {
    const el = ref.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - pin;
    const span = el.offsetHeight - (window.innerHeight - pin);
    window.scrollTo({ top: top + (span * i) / N + 2, behavior: "smooth" });
  };
  const uid = useId();
  return (
    <div ref={ref} className={aw("scroller", ...(p.variant === "stage" ? ["stage"] : []))} style={{ height: `calc(100svh + ${N * 60}svh)` }}>
      <div className={aw("stick")}>
        <Frame {...p} active={active} panelId={`${uid}-panel`} />
        <div className={aw("tabs")} role="tablist" aria-label={p.label ?? "Views"} data-accent={p.accentTabs || undefined}>
          {p.views.map((v, i) => (
            <UnstyledButton key={v.name} type="button" role="tab" aria-selected={i === active} aria-controls={`${uid}-panel`} tabIndex={i === active ? 0 : -1} className={aw("tab")} onClick={() => jump(i)}>
              {v.name}<span className={aw("track")}><span className={aw("prog")} style={{ transform: `scaleX(${i < active ? 1 : i === active ? local : 0})` }} /></span>
            </UnstyledButton>))}
        </div>
        <div className={aw("capStack")} aria-live="polite">
          {p.views.map((v, i) => <div key={v.name} className={aw("cap")} data-on={i === active} aria-hidden={i !== active}><h3 className={aw("capTitle")}>{v.title}</h3><p className={aw("capBody")}>{v.body}</p></div>)}
        </div>
      </div>
    </div>
  );
}

function Stacked(p: AppWindowProps) {
  const names = p.stacked ?? p.views.map((v) => v.name);
  return (
    <div className={aw("static", ...(p.variant ? [p.variant] : []))}>
      {names.map((name) => {
        const i = p.views.findIndex((view) => view.name === name);
        const v = p.views[i];
        if (!v) return null;
        return (
          <div key={v.name} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Frame {...p} active={i} only />
            <div className={aw("capStack")}><div className={aw("cap")} data-on="true"><h3 className={aw("capTitle")}>{v.title}</h3><p className={aw("capBody")}>{v.body}</p></div></div>
          </div>
        );
      })}
    </div>
  );
}

/** Shared browser-window frame (logo rail, depth, toolbar area, footer bar) with pinned tabs or a static view. */
export function AppWindow(p: AppWindowProps) {
  const reduced = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)");
  if (p.mode === "static") return <div className={aw(...(p.variant ? [p.variant] : []))}><Frame {...p} active={0} only /></div>;
  return reduced || (p.stackOnMobile && mobile) ? <Stacked {...p} /> : <Pinned {...p} />;
}
