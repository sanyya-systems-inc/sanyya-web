import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { FiguresStrip } from "@/components/home/FiguresStrip";
import figPackingSlip from "@/assets/figures/fig-0-1-packing-slip.svg.asset.json";
import { Everyone } from "@/components/home/Everyone";
import { Inventory } from "@/components/home/Inventory";
import { Problem } from "@/components/home/Problem";
import { Receipt } from "@/components/home/Receipt";
import { ClosingCta } from "@/components/home/ClosingCta";
import { ForCompany } from "@/components/home/ForCompany";
import { WhereverYouBuy } from "@/components/home/WhereverYouBuy";

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead({
      path: "/",
      image: "/og/home.png",
      title: "Sanyya: the receiving layer for physical spend",
      description: "Receive everything that arrives in one place, wherever you bought it. Snap the packing slip, flag problems at the door, and know what arrived.",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Sanyya",
            legalName: "Sanyya Systems, Inc.",
            url: "https://www.sanyya.ai",
            logo: "https://www.sanyya.ai/sanyya-logo.png",
            founder: {
              "@type": "Person",
              name: "Harshitha Gamahewage",
              jobTitle: "CEO & Cofounder",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Sanyya",
            applicationCategory: "BusinessApplication",
            operatingSystem: "iOS, Web",
            url: "https://www.sanyya.ai",
            description:
              "The receiving layer for physical spend. Snap the packing slip, confirm what arrived, and keep inventory right.",
          },
        ]),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <FiguresStrip />
      <Problem />
      <Receipt />
      <Inventory />
      <Everyone />
      <WhereverYouBuy />
      <ForCompany />
      <ClosingCta title="Know what arrived, starting with your next delivery." figure={figPackingSlip.url} />
    </>
  );
}
