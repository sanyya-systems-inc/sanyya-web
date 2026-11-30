import { Grid } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { IconArrowRight } from "@tabler/icons-react";
import { Section, SectionContent, SectionHeader } from "@/components/Section";
import fig3way from "@/assets/figures/receiving-match-3way.svg.asset.json";
import fig3wayMobile from "@/assets/figures/receiving-match-3way-mobile.svg.asset.json";
import { LazyImg } from "@/components/LazyImg";
import raw from "./Match.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

export function Match() {
  return (
    <Section id="match">
      <Grid gutter={{ base: 0, md: 24 }} align="center">
        <Grid.Col span={{ base: 12, md: 6 }}>
          <SectionHeader
            title="Close the loop from the receiving side."
            body="Connect your ERP or card platform, and every receipt matches to the purchase order or card transaction behind it. For POs, that closes the three-way match, so accounting pays invoices against what actually arrived. No ERP? Invoices sync in from your bill pay platform and Sanyya does the match itself."
          />
          <p className={cx("quiet")}>Not raising POs yet? Sanyya can do that too. <Link to="/ordering" className={cx("link")}>See ordering <IconArrowRight size={14} stroke={1.5} aria-hidden="true" /></Link></p>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }} className={cx("drawCol")}>
          <SectionContent>
            <div className={cx("pair")} role="img" aria-label="Three-way match: PO-2026-004, invoice INV-8812 and receipt RCV-00418 all checked.">
              <figure className={cx("figCol")}>
                <LazyImg src={fig3way.url} alt="" className={cx("fig3", "dOnly")} />
                <LazyImg src={fig3wayMobile.url} alt="" className={cx("mFig", "mOnly")} />
              </figure>
            </div>
          </SectionContent>
        </Grid.Col>
      </Grid>
    </Section>
  );
}
