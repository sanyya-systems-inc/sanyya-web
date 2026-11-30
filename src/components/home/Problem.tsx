import { Grid, Text } from "@mantine/core";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import figDoor from "@/assets/figures/home-pain-1-door.svg.asset.json";
import figShelf from "@/assets/figures/home-pain-2-shelf.svg.asset.json";
import figInvoice from "@/assets/figures/home-pain-3-invoice.svg.asset.json";
import { LazyImg } from "@/components/LazyImg";
import raw from "./Problem.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

const CARDS = [
  {
    fig: figDoor.url,
    alt: "Line drawing of a delivery box left at a door",
    q: "“Did my order come in?”",
    a: "Someone walks the building to find out.",
  },
  {
    fig: figShelf.url,
    alt: "Line drawing of boxes on warehouse shelving",
    q: "“Where did it go?”",
    a: "It arrived. Nobody wrote down where it was put.",
  },
  {
    fig: figInvoice.url,
    alt: "Line drawing of an invoice next to a box",
    q: "“Can we pay this invoice?”",
    a: "Accounting can't confirm the goods were received, so the invoice waits.",
  },
];

export function Problem() {

  return (
    <Section id="problem">
        <SectionHeader
          title={<>You know what you ordered.{" "}<span className={`sy-heading-dim ${cx("h2b")}`}>Do you know what showed up?</span></>}
          body={<>Purchasing tools track the money. Nothing tracks the box. Deliveries land on a dock, a bench or a front desk. The packing slip goes in a drawer, and the answer to “did it arrive?” lives in someone's head.</>}
        />
        <SectionContent>
        <div >
        <Grid gutter={{ base: 16, sm: 24 }} align="stretch">
          {CARDS.map(({ fig, alt, q, a }) => (
            <Grid.Col key={q} span={{ base: 12, md: 4 }}>
              <article className={cx("card")}>
                <div className={cx("stub")}>
                  <LazyImg
                    className={cx("fig")}
                    src={fig}
                    alt={alt}
                  />
                </div>
                <h3 className={cx("q")} style={{ marginBottom: 0, fontWeight: 400 }}>{q}</h3>
                <Text className={cx("a")}>{a}</Text>
              </article>
            </Grid.Col>
          ))}
        </Grid>
        </div>
        </SectionContent>
    </Section>
  );
}
