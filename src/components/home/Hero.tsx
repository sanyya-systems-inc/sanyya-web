import { StartButton } from "@/components/Waitlist";
import { Grid, Group, Stack, Text, Title } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import { IconArrowRight } from "@tabler/icons-react";
import { Container } from "@/components/Shell";
import { ReceivingDemo } from "@/components/receiving/ReceivingDemo";
import raw from "./Hero.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

export function Hero() {
  return (
    <section className={cx("hero")}>
      <Container>
        <Grid gutter={{ base: 24, md: 64 }} align="center">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap={24} className={cx("copy")}>
              <div className="sy-label">THE RECEIVING LAYER FOR PHYSICAL SPEND</div>
              <Title order={1} className={cx("headline")}>Receive through Sanyya, wherever you buy.</Title>
              <Text className={cx("sub")}>
                Snap the packing slip and Sanyya checks the delivery in, flags what's wrong, and updates your inventory. One place for everything that arrives, no matter who ordered it or where it came from.
              </Text>
              <Group gap={24} mt={8} className={cx("actions")}>
                <StartButton buttonLocation="hero" size="md" />
                <Link to="/receiving" className={cx("link")}>
                  See how receiving works <IconArrowRight size={18} stroke={1.5} aria-hidden="true" />
                </Link>
              </Group>
            </Stack>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }} mt={{ base: 32, md: 0 }} className={cx("visual")}>
            <ReceivingDemo steps={["snap", "read", "match", "received"]} size="hero" showCaptions={false} showTabs={false} />
          </Grid.Col>
        </Grid>
      </Container>
    </section>
  );
}
