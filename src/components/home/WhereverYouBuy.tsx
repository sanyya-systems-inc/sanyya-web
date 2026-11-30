import { Grid } from "@mantine/core";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import figConverge from "@/assets/figures/home-buy-however-converge.svg.asset.json";
import { LazyImg } from "@/components/LazyImg";
import raw from "./WhereverYouBuy.module.css";

const c = raw as Record<string, string>;
const cx = (...k: (string | false)[]) => k.map((n) => (n ? c[n] ?? "" : "")).filter(Boolean).join(" ");

const CHIPS = ["Any supplier", "Any payment method", "Your ERP stays your ERP"];

export function WhereverYouBuy() {

  return (
    <Section>
      <Grid gutter={{ base: 32, md: 48 }} align="center">
        <Grid.Col span={{ base: 12, md: 6 }}>
          <SectionHeader
            title="Buy however you buy. Check it in one place."
            body="Sanyya doesn't care where an order came from: a supplier portal, a card, an email, a PO. If it arrives, you receive it in Sanyya. Connect your ERP or card platform and every receipt matches back to the PO or card transaction behind it. For POs, that closes the three-way match. Sanyya plugs into the systems you already run. It never replaces them."
            bodyMaxWidth={680}
          />
          <div className={cx("chips")}>
            {CHIPS.map((chip) => (
              <span key={chip} className={cx("chip")}>
                {chip}
              </span>
            ))}
          </div>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <div className={cx("figWrap")}>
            <LazyImg
              className={cx("fig")}
              src={figConverge.url}
              alt="Line drawing of a supplier portal order, a card receipt, an email order and a PO all converging on one received box"
            />
          </div>
        </Grid.Col>
      </Grid>
    </Section>
  );
}
