import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Burger, Drawer, Group, Stack, Text, Title } from "@mantine/core";
import { useDisclosure, useWindowScroll } from "@mantine/hooks";
import logo from "@/assets/sanyya-logo-dark.png.asset.json";
import { StartButton } from "./Waitlist";
import rawClasses from "./Shell.module.css";

const classes = rawClasses as Record<"header" | "scrolled" | "inner" | "navLink" | "textBtn" | "drawerLink" | "footer" | "footerInner" | "footerTop" | "brand" | "footerLogo" | "tagline" | "legal" | "legalNote" | "noteSep" | "noteFull" | "noteShort" | "noteCoords" | "container" | "mobileCta" | "cols" | "col" | "colLabel" | "colLink" | "burger", string>;

const NAV = [
  { to: "/receiving", label: "Receiving" },
  { to: "/inventory", label: "Inventory" },
  { to: "/ordering", label: "Ordering" },
  { to: "/about", label: "About" },
] as const;

function Logo() {
  return (
    <Link to="/" aria-label="Sanyya home" style={{ display: "inline-flex" }}>
      <img src={logo.url} alt="Sanyya" height={28} style={{ height: 28, width: "auto" }} />
    </Link>
  );
}

export function Header() {
  const [scroll] = useWindowScroll();
  const [opened, { toggle, close }] = useDisclosure(false);
  return (
    <header className={`${classes.header} ${scroll.y > 4 ? classes.scrolled : ""}`}>
      <div className={classes.inner}>
        <Logo />
        <Group gap={28} visibleFrom="sm">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={classes.navLink}>{n.label}</Link>
          ))}
          <StartButton buttonLocation="header" />
        </Group>
        <Group gap={8} hiddenFrom="sm">
          <StartButton buttonLocation="header" size="sm" className={classes.mobileCta} />
          <Burger opened={opened} onClick={toggle} aria-label="Open menu" size="sm" className={classes.burger} color="#ECE6DA" />
        </Group>
      </div>
      <Drawer opened={opened} onClose={close} position="right" size="100%" title={<Logo />} hiddenFrom="sm" zIndex={1100}
        styles={{ content: { background: "var(--sy-bg)" }, header: { background: "var(--sy-bg)" } }}>
        <nav>
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={classes.drawerLink} onClick={close}>{n.label}</Link>
          ))}
        </nav>
      </Drawer>
    </header>
  );
}

export function Footer() {
  return (
    <footer className={classes.footer}>
      <div className={classes.footerInner}>
        <div className={classes.footerTop}>
          <div className={classes.brand}>
            <Link to="/" aria-label="Sanyya home" className={classes.footerLogo}>
              <img src={logo.url} alt="Sanyya" height={24} />
            </Link>
            <Text className={classes.tagline}>The receiving layer for physical spend.</Text>
          </div>
          <nav className={classes.cols} aria-label="Footer">
            {([
              ["Product", [["Receiving", "/receiving"], ["Inventory", "/inventory"], ["Ordering", "/ordering"]]],
              ["Company", [["About", "/about"], ["Contact", "mailto:contact@sanyya.ai"]]],
              ["Legal", [["Privacy", "/legal/privacy"], ["Terms", "/legal/terms"]]],
            ] as const).map(([label, items]) => (
              <div key={label} className={classes.col}>
                <div className={classes.colLabel}>{label}</div>
                {items.map(([t, href]) => href !== "mailto:contact@sanyya.ai"
                  ? <Link key={t} to={href} className={classes.colLink}>{t}</Link>
                  : <a key={t} href={href} className={classes.colLink}>{t}</a>)}
              </div>
            ))}
          </nav>
        </div>
        <div className={classes.legal}>
          <span>© 2026 Sanyya Systems, Inc.</span>
          <span className={classes.legalNote}>
            <span>Built in Oceanside, <span className={classes.noteFull}>California</span><span className={classes.noteShort}>CA</span></span>
            <span className={classes.noteSep} aria-hidden="true"> · </span>
            <span className={classes.noteCoords}>33.19° N, 117.38° W</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function Container({ children }: { children: ReactNode }) {
  return <div className={classes.container}>{children}</div>;
}

export function Reveal({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

export function PageTitle({ label, title }: { label: string; title: string }) {
  return (
    <Container>
      <Reveal>
        <Stack gap={20} pt={{ base: 72, sm: 120 }} pb={64}>
          <div className="sy-label">{label}</div>
          <Title order={1}>{title}</Title>
        </Stack>
      </Reveal>
    </Container>
  );
}
