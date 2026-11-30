import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { ReceivingHero } from "@/components/receiving/ReceivingHero";
import { Statement } from "@/components/receiving/Statement";
import { DockPanel } from "@/components/receiving/DockPanel";
import { Notify } from "@/components/receiving/Notify";
import { Match } from "@/components/receiving/Match";
import { ClosingCta } from "@/components/home/ClosingCta";
import figBox from "@/assets/figures/fig-0-2-box.svg.asset.json";

export const Route = createFileRoute("/receiving")({
  head: () => pageHead({
    path: "/receiving",
    image: "/og/receiving.png",
    title: "Receiving software with packing slip scanning · Sanyya",
    description: "Snap the packing slip, confirm what's in the box, flag shorts and damage, and put it away. Every delivery checked in properly, from one phone.",
  }),
  component: Receiving,
});

function Receiving() {
  return (
    <>
      <ReceivingHero />
      <Statement />
      <DockPanel />
      <Notify />
      <Match />
      <ClosingCta
        title="The next box through your door is a good place to start."
        sub=""
        figure={figBox.url}
      />
    </>
  );
}
