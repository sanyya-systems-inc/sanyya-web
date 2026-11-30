import type { ReactNode } from "react";
import { Title } from "@mantine/core";
import { Container } from "@/components/Shell";
import { StartButton } from "@/components/Waitlist";
import { LazyImg } from "@/components/LazyImg";
import raw from "./ClosingCta.module.css";

const c = raw as Record<string, string>;

export function ClosingCta({
  title = "Your next delivery is already on its way.",
  sub,
  note,
  action,
  noteStyle = "mono",
  figure,
}: {
  title?: string;
  sub?: string;
  note?: string;
  action?: ReactNode;
  noteStyle?: "mono" | "body";
  figure?: string;
}) {
  return (
    <section id="start" className={c["band"] ?? ""}>
      <Container>
        <div className={c["inner"] ?? ""}>
          <div className={c["copy"] ?? ""}>
            <div className={c["tear"] ?? ""} aria-hidden="true" />
            <Title order={2} fz="var(--sy-close-fz)" className={c["h"] ?? ""}>
              {title}
            </Title>
            {sub ? <p className={c["sub"] ?? ""}>{sub}</p> : <div className={c["actionSpacer"]} style={{ height: sub === undefined ? 32 : 36 }} />}
            {note && <p className={c[noteStyle === "body" ? "noteBody" : "note"] ?? ""}>{note}</p>}
            {action ?? (
              <StartButton buttonLocation="closing" className="sy-btn" size="md" />
            )}
          </div>
          {figure && (
            <div className={c["figureWrap"] ?? ""} aria-hidden="true">
              <LazyImg src={figure} alt="" className={c["figure"] ?? ""} />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
