import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { AboutHero, AboutStory, Founder } from "@/components/about/AboutSections";
import { ClosingCta } from "@/components/home/ClosingCta";
import figBox from "@/assets/figures/fig-0-2-box.svg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => pageHead({
    path: "/about",
    image: "/og/about.png",
    title: "About Sanyya: because receiving is broken",
    description: "Why Sanyya exists: the receipt is the missing record in physical spend. The story behind the receiving layer, from loading docks to lab benches.",
  }),
  component: About,
});

function About() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <Founder />
      <ClosingCta title="Pay once, for what actually arrived." sub="" figure={figBox.url} />
    </>
  );
}
