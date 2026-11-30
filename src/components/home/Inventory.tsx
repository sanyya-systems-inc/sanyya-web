import { Grid } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import {
  IconAlertTriangle,
  IconArrowRight,
  IconCalendarDue,
  IconChartLine,
  IconMapPin,
  IconSearch,
} from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import { InventoryWindow } from "@/components/inventory/InventoryWindow";
import raw from "./Inventory.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

const FEATURES = [
  {
    icon: <IconMapPin size={20} stroke={1.5} aria-hidden="true" />,
    title: "Know where everything is.",
    line: "Locations down to the shelf or bin.",
  },
  {
    icon: <IconCalendarDue size={20} stroke={1.5} aria-hidden="true" />,
    title: "Stay ahead of expiry.",
    line: "Lot and expiry tracked on every item, with alerts before things go bad.",
  },
  {
    icon: <IconAlertTriangle size={20} stroke={1.5} aria-hidden="true" />,
    title: "Never run out by surprise.",
    line: "Low-stock alerts when it's time to reorder.",
  },
  {
    icon: <IconChartLine size={20} stroke={1.5} aria-hidden="true" />,
    title: "Track what gets used.",
    line: "Log usage and counts update.",
  },
  {
    icon: <IconSearch size={20} stroke={1.5} aria-hidden="true" />,
    title: "Find anything.",
    line: "Search everything you've received and everything on the shelf.",
  },
];

export function Inventory() {
  return (
    <Section>
        <SectionHeader
          title="Receive well, and inventory takes care of itself."
          body="Every receipt lands in inventory automatically, so your counts start from what really arrived, not from what someone remembered to type in."
        />
        <SectionContent>
        <Grid gutter={{ base: 24, md: 48 }} align="flex-start">
          <Grid.Col span={{ base: 12, md: 5 }}>
            <ul className={cx("features")}>
              {FEATURES.map(({ icon, title, line }) => (
                <li key={title} className={cx("feature")}>
                  <span className={cx("fIcon")}>{icon}</span>
                  <div className={cx("fText")}>
                    <h3 className={cx("fTitle")} style={{ margin: 0 }}>{title}</h3>
                    <span className={cx("fLine")}>{line}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/inventory" className={cx("explore", "exploreDesktop")}>
              Explore inventory
              <IconArrowRight size={16} stroke={1.5} aria-hidden="true" />
            </Link>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 7 }}>
            <InventoryWindow mode="static" rowCount={8} />
            <Link to="/inventory" className={cx("explore", "exploreMobile")}>
              Explore inventory
              <IconArrowRight size={16} stroke={1.5} aria-hidden="true" />
            </Link>
          </Grid.Col>
        </Grid>
        </SectionContent>
    </Section>
  );
}
