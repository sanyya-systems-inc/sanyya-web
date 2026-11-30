import { useEffect, useRef, useState, type ReactNode } from "react";
import { Grid } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Section, SectionHeader } from "@/components/Section";
import mark from "@/assets/sanyya-mark-gradient-2.png.asset.json";
import raw from "./Notify.module.css";
import { Phone } from "./ReceivingDemo";

const c = raw as Record<string, string>;
const cx = (k: string) => c[k] ?? "";

// Timeline (ms)
const M1 = 0, T1 = 850, M2 = 1750, M3 = 2950, T2 = 3550, M4 = 4250;
const FADE = M4 + 4000, CYCLE = FADE + 400;
const LEAD = 0;

function Avatar({ app }: { app?: boolean }) {
  return app ? (
    <span className={cx("avatar")}><img src={mark.url} alt="" width={18} height={18} /></span>
  ) : (
    <span className={cx("avatar")}>LJ</span>
  );
}

function Msg({ app, time, show, children }: { app?: boolean; time: string; show: boolean; children: ReactNode }) {
  return (
    <motion.div
      className={cx("msg")}
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      aria-hidden={!show}
    >
      <Avatar app={!!app} />
      <div className={cx("body")}>
        <div className={cx("meta")}>
          <span className={cx("name")}>{app ? "Sanyya" : "Lee Jordan"}</span>
          {app && <span className={cx("app")}>APP</span>}
          <span className={cx("time")}>{time}</span>
        </div>
        <div className={cx("text")}>{children}</div>
      </div>
    </motion.div>
  );
}

function Typing({ show }: { show: boolean }) {
  return (
    <motion.div className={cx("msg")} initial={false} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 0.15 }} aria-hidden>
      <Avatar app />
      <div className={cx("dots")}><span /><span /><span /></div>
    </motion.div>
  );
}

export function Notify() {
  const reducedMotion = useReducedMotion();
  const mobile = useMediaQuery("(max-width: 767px)", false);
  const reduced = reducedMotion || mobile;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const [t, setT] = useState(-LEAD);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (!inView) { setT(-LEAD); return; }
    if (hover) return;
    const id = setInterval(() => setT((p) => (p + 50 >= CYCLE ? 0 : p + 50)), 50);
    return () => clearInterval(id);
  }, [inView, hover, reduced]);

  const e = reduced ? M4 + 1 : t;
  const fading = !reduced && e >= FADE;
  const on = (s: number) => e >= s && !fading;

  return (
    <Section id="notify" className={cx("sec")}>
      <Grid gutter={{ base: 40, md: 64 }}>
        <Grid.Col span={{ base: 12, md: 5 }} className={cx("copy")}>
          <SectionHeader
            title="“It’s here” reaches the right person."
            body="Connect Sanyya to Slack, and whoever ordered the item hears the moment it’s received, with where it was put. Or they can just ask Sanyya."
          />
          <div className={cx("facts")}>
            {[["WHO", "Oliver Wood"], ["WHEN", "10:42"], ["WHERE", "Lab 2 / Bench A"]].map(([k, v]) => (
              <div key={k}><div className={cx("fk")}>{k}</div><div className={cx("fv")}>{v}</div></div>
            ))}
          </div>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <div className={cx("phoneCrop")}>
            <div ref={ref} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} role="img"
              aria-label="Chat thread: Lee Jordan asks Sanyya if the Thermo pipette tips arrived. Sanyya replies Oliver Wood checked in 2 boxes at 10:42, in Lab 2 / Bench A, and that 6 boxes are on hand, all in Lab 2 / Bench A.">
              <Phone style={{ height: "var(--ph)", maxWidth: "100%" }}>
                <div className={cx("mobile")}>
            <div className={cx("header")}>
              <span className={cx("channel")}># lab-orders</span>
              <span className={cx("where")}>in Slack</span>
            </div>
            <div className={cx("thread")}>
              <Msg time="10:51" show={on(M1)}>
                <span className={cx("mention")}>@Sanyya</span> did the Thermo order of pipette tips arrive?
              </Msg>
              <div className={cx("slot")}>
                <Typing show={on(T1) && e < M2} />
                <Msg app time="10:51" show={on(M2)}>
                  Yes. <strong>Oliver Wood</strong> checked in 2 boxes of ClipTip 200µL tips at <strong>10:42</strong> today. They’re in <strong>Lab 2 / Bench A</strong>.
                  <div className={cx("attach")}>
                    <span>RCV-00419 · Thermo Fisher · Lot PT-2210 · Exp 2027-11</span>
                    <a href="#match" className={cx("link")}>View receipt →</a>
                  </div>
                </Msg>
              </div>
              <Msg time="10:52" show={on(M3)}>how many do we have left?</Msg>
              <div className={cx("slot")}>
                <Typing show={on(T2) && e < M4} />
                <Msg app time="10:52" show={on(M4)}>
                  <span className={cx("num")}>6</span> boxes on hand, all in Lab 2 / Bench A.
                </Msg>
              </div>
            </div>
</div>
              </Phone>
            </div>
          </div>
        </Grid.Col>
      </Grid>
    </Section>
  );
}
