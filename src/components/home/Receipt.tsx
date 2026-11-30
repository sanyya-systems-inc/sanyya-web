import { Grid } from "@mantine/core";
import { Section, SectionHeader } from "@/components/Section";
import raw from "./Receipt.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

const ROWS = [
  { label: "Item", value: "2D lidar scanner, 360° · Qty 4 of 5" },
  { label: "Serials", value: "LD-0391 to LD-0394" },
  { label: "Condition", value: "1 short · 1 lens scratched · 3 photos" },
  { label: "Received", value: "Nov 18, 10:47 · Oliver Wood" },
  { label: "From", value: "Digi-Key · Packing slip PS-3310" },
  { label: "Put away", value: "Sensor cage · Shelf 2" },
];

export function Receipt() {
  return (
    <Section>
        <Grid className={cx("grid")} gutter={{ base: 24, md: 48 }}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <SectionHeader
              title="A purchase order is a plan. A receipt is what actually happened."
              body="Every delivery received in Sanyya becomes a clean, searchable record you can stand behind."
              bodyMaxWidth={480}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <div className={`${cx("receipt")} ${cx("is-in")}`}>
              <div className={cx("head")}>
                <h3 className={cx("headTitle")} style={{ margin: 0 }}>Receipt</h3>
                <span className={cx("headRef")}>RCV-00418</span>
              </div>
              {ROWS.map(({ label, value }, i) => (
                <div key={label} className={cx("row")}>
                  <span className={cx("rowLabel")}>{label}</span>
                  <span className={cx("rowValue")}>{value}</span>
                </div>
              ))}
              <div className={cx("stampRow")}>
                <span className={cx("stamp")}>Received</span>
              </div>
              <div className={cx("zigzag")} aria-hidden="true" />
            </div>
          </Grid.Col>
        </Grid>
    </Section>
  );
}
