import type { ReactNode } from "react";
import { Title } from "@mantine/core";
import { Container } from "@/components/Shell";
import raw from "./PageHero.module.css";

const c = raw as Record<string, string>;

/** Shared page hero: headline, fixed gap, then the (pinned) visual. Same spacing on every page. */
export function PageHero({ title, label, children, mobileLayout, subline }: { title: ReactNode; label: string; children: ReactNode; mobileLayout?: "inventory" | "left"; subline?: ReactNode }) {
  return (
    <div className={`${c["hero"] ?? ""} ${mobileLayout === "inventory" ? c["inventoryMobile"] ?? "" : mobileLayout === "left" ? c["leftMobile"] ?? "" : ""}`}>
      <Container><Title order={1} className={c["title"] ?? ""}>{title}</Title>{subline && <p className={c["subline"]}>{subline}</p>}</Container>
      <section aria-label={label} className={c["visual"] ?? ""}><Container>{children}</Container></section>
    </div>
  );
}
