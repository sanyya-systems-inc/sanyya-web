import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { InventoryHero, InventoryStatesCarousel } from "@/components/inventory/InventoryWindow";
import { BuiltFromReceiving, CountsStayRight, StartWhereYouAre } from "@/components/inventory/InventorySections";
import { ClosingCta } from "@/components/home/ClosingCta";
import figShelf from "@/assets/figures/fig-0-3-shelf.svg.asset.json";

export const Route = createFileRoute("/inventory")({
  head: () => pageHead({
    path: "/inventory",
    image: "/og/inventory.png",
    title: "Inventory tracking that starts at receiving · Sanyya",
    description: "Inventory that updates the moment a delivery is received. Locations, lot and expiry, and counts that stay right, for labs, shops and warehouses.",
  }),
  component: Inventory,
});

function Inventory() {
  return (
    <>
      <InventoryHero />
      <BuiltFromReceiving />
      <InventoryStatesCarousel />
      <StartWhereYouAre />
      <CountsStayRight />
      <ClosingCta title="Your inventory is only as good as your receiving." sub="" figure={figShelf.url} />
    </>
  );
}
