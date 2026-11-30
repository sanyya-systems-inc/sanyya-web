import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { ContactButton } from "@/components/ContactButton";
import { OrderingHero } from "@/components/ordering/OrderingWindow";
import { ChangeLog, HandOff, OverBilling } from "@/components/ordering/OrderingSections";
import { ClosingCta } from "@/components/home/ClosingCta";
import figPackingSlip from "@/assets/figures/fig-0-1-packing-slip.svg.asset.json";

export const Route = createFileRoute("/ordering")({
  head: () => pageHead({
    path: "/ordering",
    image: "/og/ordering.png",
    title: "Purchase requests and approvals · Sanyya",
    description: "Ask for it once, route it to the right approvers, and turn approvals into orders. Then every order becomes a receiving job.",
  }),
  component: Ordering,
});

function Ordering() {
  return (
    <>
      <OrderingHero />
      <HandOff />
      <OverBilling />
      <ChangeLog />
      <ClosingCta title="Bring your ordering with you."
        sub="If you already raise POs somewhere else, keep doing that. Receiving works either way. If you'd rather run it all in one place, we'll set it up with you."
        note="Already running for teams today."
        noteStyle="body"
        figure={figPackingSlip.url}
        action={<ContactButton />} />
    </>
  );
}
