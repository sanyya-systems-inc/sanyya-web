import type { ReactNode } from "react";
import { useSwipeTrack } from "@/components/useSwipeTrack";
import { SwipeNavigation } from "@/components/SwipeNavigation";
import { Phone } from "@/components/receiving/ReceivingDemo";
import raw from "./InventoryCarousel.module.css";

const c = raw as Record<string, string>;
export type CarouselView = { name: string; title: string; body: string; render: () => ReactNode };

/** Mobile-only swipe carousel of the Inventory hero states; no autoplay. */
export function InventoryCarousel({ views, label }: { views: CarouselView[]; label: string }) {
  const { track, active, go } = useSwipeTrack();
  return (
    <div className={c["root"]} role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={track} className={c["track"]}>
        {views.map((v, i) => (
          <div key={v.name} className={c["card"]} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${views.length}: ${v.name}`}>
            <h3 className={c["title"]}>{v.title}</h3>
            <p className={c["body"]}>{v.body}</p>
            <div className={c["phone"]}><Phone style={{ height: "min(520px, 68svh)", maxWidth: "100%" }}>{v.render()}</Phone></div>
          </div>
        ))}
      </div>
      <SwipeNavigation labels={views.map((view) => view.name)} active={active} onSelect={go} />
    </div>
  );
}
