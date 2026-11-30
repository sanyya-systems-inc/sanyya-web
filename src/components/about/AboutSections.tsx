import { Anchor, Title } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { IconBrandLinkedin, IconCheck } from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import dockDoor from "@/assets/figures/about-dock-door.svg.asset.json";
import logger from "@/assets/figures/about-condition-logger.svg.asset.json";
import headshot from "@/assets/harshitha-headshot-square.jpg.asset.json";
import { LazyImg } from "@/components/LazyImg";
import raw from "./AboutSections.module.css";

const c = raw as Record<string, string>;

export function AboutHero() {
  return (
    <Section spacing="aboutHero">
      <div className={c["eyebrow"] ?? ""}>About Sanyya</div>
      <Title order={1} className={c["openingTitle"] ?? ""}>Sanyya exists because receiving is broken.</Title>
      <p className={c["lead"] ?? ""}>Every company buys and sells. Most can't prove what they actually received.</p>
    </Section>
  );
}

function StorySection({ title, label, art, children, below }: { title: string; label: string; art?: { src: string; alt: string }; children: React.ReactNode; below?: React.ReactNode }) {
  return (
    <Section spacing="aboutStory" className={c["storySection"] ?? ""}>
      <div className={c["sectionRule"] ?? ""} />
      <div className={c["storyGrid"] ?? ""}>
        <div className={c["storyHeading"] ?? ""}>
          <div className={c["sectionLabel"] ?? ""}>{(() => { const [n, ...rest] = label.split(" · "); return rest.length ? <><span style={{ color: "var(--sy-accent)" }}>{n}</span> · {rest.join(" · ")}</> : label; })()}</div>
          <Title order={2} className={c["storyTitle"] ?? ""}>{title}</Title>
          {art && <div className={c["storyArt"] ?? ""}>
            <LazyImg src={art.src} alt={art.alt} className={c["storyDrawing"] ?? ""} />
          </div>}
        </div>
        <div className={c["story"] ?? ""}>{children}</div>
      </div>
      {below}
    </Section>
  );
}

function PackingSlip() {
  return (
    <article className={c["packingSlip"] ?? ""}>
      <p>A packing slip, checked at the door, is the only record that an order arrived, how much of it arrived, and the condition it arrived in.</p>
      <ul className={c["slipChecks"] ?? ""}>
        {["ARRIVED", "QUANTITY", "CONDITION"].map((label) => <li key={label}>
          <IconCheck size={16} stroke={1.5} aria-hidden="true" />{label}
        </li>)}
      </ul>
    </article>
  );
}

export function AboutStory() {
  return (
    <>
      <StorySection label="01 · WHERE IT STARTED" title="It started at the loading dock." art={{ src: dockDoor.url, alt: "Line drawing of a receiving dock door with boxes on the platform" }}>
        <p>Sanyya grew out of twelve years of operations at biotech and medtech startups. That work happened on loading docks and warehouse floors, in stockrooms, cold rooms and freezers, at lab benches, in storage units, and at the front desk where boxes pile up.</p>
        <p>In most of those places, receiving was nobody's job and everybody's problem. Different people signed for different deliveries. No one was sure whether something had arrived. Boxes were misplaced, and scientists and lab managers lost hours looking for them. Packing slips went into a stack to be scanned on Friday, and Friday never came.</p>
      </StorySection>
      <StorySection label="02 · WHAT A RECEIPT PROVES" title="A purchase isn't finished until it's received." art={{ src: logger.url, alt: "Reagent box with a temperature logger and its in-range readout" }}>
        <p>Strip any company down and it does two things: it buys and it sells. Selling gets a CRM, dashboards and a team. Buying gets a card program, a bill-pay tool and, as the company grows, a purchase order system. None of them record whether the thing actually arrived. The receipt, the one record that proves the purchase happened, is usually the piece that's missing.</p>
        <PackingSlip />
        <p>Some of what arrives can't be judged by looking at the box. Reagents ship with temperature loggers, because a few hours out of range can quietly ruin them. Sensitive parts ship with shock sensors that record every drop and jolt in transit. That data has to be read when the box comes in. Skip it, and a failed experiment can take round after round of repeated work to trace back to a box that sat warm on a truck.</p>
      </StorySection>
      <StorySection label="03 · WHAT IT COSTS" title="Messy receiving gets expensive." below={<>
        <ul className={c["costGrid"] ?? ""}>
          <li><div className={c["costTag"] ?? ""}>ACCOUNTS PAYABLE</div><div>Invoices paid for goods that never fully arrived.</div></li>
          <li><div className={c["costTag"] ?? ""}>PURCHASING</div><div>Equipment bought twice, because no one knew the first one was already on a shelf.</div></li>
          <li><div className={c["costTag"] ?? ""}>AUDIT</div><div>Audits where most sampled purchases fail, because the packing slip is gone.</div></li>
          <li><div className={c["costTag"] ?? ""}>FINANCE</div><div>Audits and fundraising diligence where finance has no clean record to show, so the team spends days pulling extra evidence together.</div></li>
          <li><div className={c["costTag"] ?? ""}>LAB / BUILD</div><div>Failed experiments and builds whose root cause happened in transit, and is hard to trace back.</div></li>
          <li className={c["costNote"] ?? ""}><p className={c["costClosing"] ?? ""}>Most companies accept this as the cost of doing business. It doesn't have to be.</p></li>
        </ul>
      </>}>
        <p>When the record of receipt is incomplete, the cost shows up far from the dock:</p>
      </StorySection>
      <StorySection label="04 · LOOKING FOR A FIX" title="Every tool started from the wrong end.">
        <p>The usual answers came first: spreadsheets, custom scripts on top of shared drives, a lightweight purchasing tool that was dropped within a month, and a six-figure implementation of a market-leading procurement suite.</p>
        <p>Each one was built around the purchase order and the invoice. None of them handled what physically showed up: partial shipments, substitutions, damaged boxes, the condition data riding along with the order. The three-way match kept living in a spreadsheet.</p>
        <p>Inventory was its own problem. Lab managers track far more than counts: catalog and lot numbers, opened and expiry dates, the exact shelf, box and slot, storage temperature, hazard class, reorder points. None of the big systems connected to any of that. The best lab managers kept it right anyway, by hand. They checked every delivery in and built their own check-out stations, with an iPad and a scripted form at every freezer and shelf. It worked because they made it work, but it was manual and tedious, and it all hinged on a receipt no system was capturing.</p>
        <p>There was no single moment where it clicked. It was a long, messy process of watching the same problem survive every tool. The conclusion was simple: companies don't need another way to buy. They need a reliable way to receive.</p>
      </StorySection>
      <StorySection label="05 · WHAT SANYYA IS" title="Receipt is the truth.">
        <p>Sanyya is the receiving layer for physical spend. Whoever is at the door snaps the packing slip, confirms what's in the box, photographs anything damaged or wrong, and puts it away. That record of receipt then reaches everyone who needs it: the person waiting on the order, finance matching the invoice, inventory, and the ERP you already run.</p>
        <p>Receive through Sanyya, wherever you buy. It started in biotech and medtech, and it's built for every company that receives anything physical.</p>
        <p><Link to="/receiving" className={c["more"] ?? ""}>See how receiving works</Link></p>
      </StorySection>
    </>
  );
}

export function Founder() {
  return (
    <Section spacing="aboutFounder" className={c["founderSection"] ?? ""}>
      <SectionHeader title="Who's building it." />
      <SectionContent>
        <div className={c["founderGrid"] ?? ""}>
          <article className={c["founderCard"] ?? ""}>
            <div className={c["photo"] ?? ""}>
              <img src={headshot.url} alt="Harshitha Gamahewage" />
              <div className={c["photoWarmth"] ?? ""} aria-hidden="true" />
            </div>
            <div className={c["founderText"] ?? ""}>
              <h3 className={c["founderName"] ?? ""}>Harshitha Gamahewage</h3>
              <div className={c["founderRole"] ?? ""}>CEO and Cofounder</div>
              <p className={c["founderBio"] ?? ""}>
                Harshitha has twelve years of experience in hardware and biotech operations, starting as an EDVT engineer at Cisco and then cofounding ReThink Medical, which built a wrist-worn heart failure monitor. As the first operations hire at BigHat Biosciences, Harshitha built the company's facilities and operating infrastructure through its growth from incubator space to 66,000 square feet of lab and office space. Sanyya is built on that experience.
              </p>
              <div className={c["founderCredential"] ?? ""}>Bioengineering, UC Berkeley</div>
              <Anchor
                href="https://www.linkedin.com/in/harshitha-gamahewage-0998175b/"
                target="_blank"
                rel="noreferrer"
                aria-label="Harshitha Gamahewage on LinkedIn"
                className={c["linkedin"] ?? ""}
              >
                <IconBrandLinkedin size={18} stroke={1.5} aria-hidden="true" />
              </Anchor>
            </div>
          </article>
        </div>
      </SectionContent>
    </Section>
  );
}
