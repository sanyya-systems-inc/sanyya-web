import type { ReactNode } from "react";
import { Title } from "@mantine/core";
import { Container } from "@/components/Shell";
import raw from "./Section.module.css";

const c = raw as Record<string, string>;

/** Shared wrapper for every non-hero section: owns all vertical spacing. */
export function Section({ id, className, spacing, children }: { id?: string; className?: string; spacing?: "aboutStory" | "aboutHero" | "aboutFounder"; children: ReactNode }) {
  return (
    <section id={id} className={`${c["section"] ?? ""} ${spacing ? c[spacing] ?? "" : ""} ${className ?? ""}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** heading → 20px → body */
export function SectionHeader({ title, body, bodyMaxWidth }: { title: ReactNode; body?: ReactNode; bodyMaxWidth?: number }) {
  return (
    <div className={c["head"] ?? ""}>
      <Title order={2} className={c["title"] ?? ""}>{title}</Title>
      {body && <p className={c["body"] ?? ""} style={bodyMaxWidth ? { maxWidth: bodyMaxWidth } : undefined}>{body}</p>}
    </div>
  );
}

/** 56px below the header, then the main content. */
export function SectionContent({ children }: { children: ReactNode }) {
  return <div className={c["content"] ?? ""}>{children}</div>;
}
