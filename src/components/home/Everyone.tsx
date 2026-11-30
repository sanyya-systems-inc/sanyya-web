import { Grid } from "@mantine/core";
import {
  IconBuildingWarehouse,
  IconChartBar,
  IconFileSearch,
  IconReceipt2,
  IconUserCheck,
} from "@tabler/icons-react";
import type { TablerIcon } from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import figFanout from "@/assets/figures/home-check-in-once-fanout.svg.asset.json";
import { LazyImg } from "@/components/LazyImg";
import raw from "./Everyone.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

type Row = { role: string; gain: string; icon: TablerIcon };

const ROWS: Row[] = [
  {
    role: "Whoever's at the door",
    gain: "A fast, reliable way to check in everything that arrives",
    icon: IconBuildingWarehouse,
  },
  {
    role: "Whoever ordered it",
    gain: "A Slack message the moment it's here, and where it was put",
    icon: IconUserCheck,
  },
  {
    role: "Accounting",
    gain: "Verified receipts, so invoices get paid with confidence",
    icon: IconReceipt2,
  },
  {
    role: "Finance",
    gain: "A clear view of what was bought and what actually showed up",
    icon: IconChartBar,
  },
  {
    role: "Auditors",
    gain: "A complete receiving history, ready to sample",
    icon: IconFileSearch,
  },
];

export function Everyone() {

  return (
    <Section>
      <SectionHeader
        title="Check it in once. Everyone gets what they need."
      />
      <SectionContent>
        <div >
        <Grid gutter={{ base: 32, md: 64 }} align="center">
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 2, sm: 1 }} className={cx("figCol")}>
            <LazyImg
              className={cx("fig")}
              src={figFanout.url}
              alt="Line drawing of one checked-in box fanning out to the people who need it"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }} order={{ base: 1, sm: 2 }}>
            <ul className={cx("rows")}>
              {ROWS.map((r) => {
                const Icon = r.icon;
                return (
                  <li key={r.role} className={cx("row")}>
                    <span className={cx("role")}>
                      <Icon className={cx("icon")} size={20} stroke={1.5} aria-hidden />
                      <span>{r.role}</span>
                    </span>
                    <span className={cx("gain")}>{r.gain}</span>
                  </li>
                );
              })}
            </ul>
          </Grid.Col>
        </Grid>
        </div>
      </SectionContent>
    </Section>
  );
}
