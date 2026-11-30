import { createTheme, type MantineColorsTuple } from "@mantine/core";

const paper: MantineColorsTuple = [
  "#FBF9F5", "#F6F2EB", "#F1ECE2", "#EEE9DE", "#ECE6DA",
  "#D9D2C4", "#C4BCAD", "#A39B8C", "#7D766A", "#57524A",
];

export const theme = createTheme({
  primaryColor: "paper",
  primaryShade: 4,
  autoContrast: true,
  luminanceThreshold: 0.4,
  colors: {
    paper,
    // Neutralise built-in accent palettes so nothing falls back to blue/violet/indigo.
    blue: paper,
    violet: paper,
    indigo: paper,
    grape: paper,
    dark: ["#F4F3F7", "#A9A6B8", "#7E7B8E", "#2A2935", "#23222D", "#1B1A24", "#14141B", "#0E0E13", "#0A0A0E", "#060609"],
  },
  white: "#F4F3F7",
  black: "#0E0E13",
  defaultRadius: "4px",
  radius: { xs: "2px", sm: "4px", md: "6px", lg: "6px", xl: "6px" },
  fontFamily: "Inter, system-ui, sans-serif",
  fontFamilyMonospace: "'JetBrains Mono', ui-monospace, monospace",
  headings: {
    fontFamily: "'Space Grotesk', Inter, sans-serif",
    fontWeight: "600",
    sizes: {
      h1: { fontSize: "clamp(44px, 6vw, 80px)", lineHeight: "1.05" },
      h2: { fontSize: "clamp(32px, 4vw, 48px)", lineHeight: "1.1" },
      h3: { fontSize: "24px", lineHeight: "1.2" },
    },
  },
  fontSizes: { md: "17px", lg: "18px" },
  lineHeights: { md: "1.6" },
  focusRing: "auto",
  other: { accent: "#A89BD9" },
  components: {
    Button: {
      defaultProps: { radius: "sm" },
      classNames: { root: "sy-btn" },
      styles: { root: { fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500 } },
    },
    Title: { styles: { root: { letterSpacing: "-0.02em" } } },
  },
});
