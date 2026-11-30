import { Grid, Text } from "@mantine/core";
import { IconBell, IconCamera, IconChevronDown } from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import raw from "./HowItWorks.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

function SlipMock() {
  return (
    <div className={cx("mock")} aria-hidden="true">
      <div className={cx("miniSlip")}>
        <div className={cx("slipVendor")}>Northwind Supply</div>
        <div className={cx("slipNo")}>PS-208314</div>
        <div className={cx("slipRow")}>
          <span>Nitrile gloves, M</span>
          <span>20</span>
        </div>
        <div className={cx("slipRow")}>
          <span>Gauze pads 4x4</span>
          <span>12</span>
        </div>
      </div>
      <div className={cx("scanFrame")}>
        <i className={cx("corner", "ctl")} />
        <i className={cx("corner", "ctr")} />
        <i className={cx("corner", "cbl")} />
        <i className={cx("corner", "cbr")} />
      </div>
    </div>
  );
}

function CheckMock() {
  return (
    <div className={cx("mock", "mockPad")} aria-hidden="true">
      <div className={cx("mockLabel")}>Line 1 / Check</div>
      <div className={cx("checkRow")}>
        <span className={cx("checkBox")} />
        <span className={cx("checkName")}>Nitrile gloves, M</span>
        <span className={cx("checkQty")}>20</span>
      </div>
      <div className={cx("checkRow")}>
        <span className={cx("checkBox")} />
        <span className={cx("checkName")}>Sharps container 2L</span>
        <span className={cx("chip")}>Damaged</span>
        <span className={cx("camTile")}>
          <IconCamera size={14} stroke={1.5} aria-hidden="true" />
        </span>
      </div>
      <div className={cx("checkRow")}>
        <span className={cx("checkBox")} />
        <span className={cx("checkName")}>Gauze pads 4x4</span>
        <span className={cx("checkQty")}>12</span>
      </div>
    </div>
  );
}

function PutAwayMock() {
  return (
    <div className={cx("mock", "mockPad")} aria-hidden="true">
      <div className={cx("mockLabel")}>Put away</div>
      <div className={cx("picker")}>
        <span className={cx("pickerLoc")}>Freezer B / Shelf 2</span>
        <IconChevronDown size={14} stroke={1.5} aria-hidden="true" />
      </div>
      <div className={cx("slack")}>
        <span className={cx("slackIcon")}>
          <IconBell size={13} stroke={1.5} aria-hidden="true" />
        </span>
        <span className={cx("slackBody")}>
          <span className={cx("slackTitle")}>Your order arrived</span>
          <span className={cx("slackSub")}>Nitrile gloves, M · Receiving dock</span>
        </span>
      </div>
    </div>
  );
}

const STEPS = [
  {
    n: "01",
    title: "Snap.",
    body: "Take a photo of the packing slip in the Sanyya app. AI trained on how each vendor lays out its slips pulls every field for you.",
    mock: <SlipMock />,
  },
  {
    n: "02",
    title: "Check.",
    body: "Confirm quantity, lot, expiry and condition. Add photos or a temperature reading. Flag anything short, over, damaged or wrong.",
    mock: <CheckMock />,
  },
  {
    n: "03",
    title: "Put away.",
    body: "Choose where it goes. The person who ordered it gets a Slack message that it's here, and your inventory updates on its own.",
    mock: <PutAwayMock />,
  },
];

export function HowItWorks() {
  return (
    <Section id="how">
        <SectionHeader title="Three steps at the door. Done in seconds." />
        <SectionContent>
        <div className={cx("steps")}>
          <Grid gutter={{ base: 16, sm: 24 }} className={cx("grid")}>
            {STEPS.map(({ n, title, body, mock }) => (
              <Grid.Col key={n} span={{ base: 12, md: 4 }} className={cx("col")}>
                <article className={cx("step")}>
                  <div className={cx("num")}>{n}</div>
                  <h3 className={cx("stepTitle")} style={{ marginBottom: 0 }}>{title}</h3>
                  <Text className={cx("stepBody")}>{body}</Text>
                  {mock}
                </article>
              </Grid.Col>
            ))}
          </Grid>
        </div>
        </SectionContent>
    </Section>
  );
}
