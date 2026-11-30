import { Container } from "@/components/Shell";
import figPackingSlip from "@/assets/figures/fig-0-1-packing-slip.svg.asset.json";
import figBox from "@/assets/figures/fig-0-2-box.svg.asset.json";
import figShelf from "@/assets/figures/fig-0-3-shelf.svg.asset.json";
import { LazyImg } from "@/components/LazyImg";
import raw from "./FiguresStrip.module.css";

const c = raw as Record<string, string>;
const cx = (...k: string[]) => k.map((n) => c[n] ?? "").join(" ");

const FIGS = [
  {
    src: figPackingSlip.url,
    alt: "Line drawing of a packing slip lifting off a stack of boxes",
    title: "Any vendor, any slip.",
    body: "Sanyya reads the packing slip, whatever the format, and pulls out every line.",
  },
  {
    src: figBox.url,
    alt: "Line drawing of items being checked into a box",
    title: "Checked line by line.",
    body: "Each line is matched to what was ordered, with lot and expiry captured as it's checked.",
  },
  {
    src: figShelf.url,
    alt: "Line drawing of items put away on warehouse shelving",
    title: "Put away and counted.",
    body: "Every item lands in a location, and on-hand updates the moment it's received.",
  },
];

export function FiguresStrip() {
  return (
    <section className={cx("strip")}>
      <Container>
        <div className={cx("cols")}>
          {FIGS.map((fig) => (
            <div key={fig.title} className={cx("col")}>
              <LazyImg
                className={cx("fig")}
                src={fig.src}
                alt={fig.alt}
              />
              <h3 className={cx("title")} style={{ marginBottom: 0 }}>{fig.title}</h3>
              <p className={cx("body")}>{fig.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
