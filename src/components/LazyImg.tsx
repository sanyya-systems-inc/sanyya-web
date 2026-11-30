import { type ImgHTMLAttributes } from "react";

/** Drawing aspect ratios (viewBox width/height) so the empty box matches before load. */
const RATIOS: Record<string, [number, number]> = {
  "about-condition-logger": [249, 154.6],
  "about-dock-door": [358.4, 449],
  "fig-0-1-packing-slip": [245.8, 147],
  "fig-0-2-box": [258, 202],
  "fig-0-3-shelf": [186.9, 197],
  "home-buy-however-converge": [521.2, 288],
  "home-check-in-once-fanout": [515.6, 332.8],
  "home-pain-1-door": [271.8, 248],
  "home-pain-2-shelf": [186.9, 197],
  "home-pain-3-invoice": [245.8, 145],
  "inventory-import-spreadsheet": [403.5, 256],
  "receiving-anything-that-arrives": [900.6, 132],
  "receiving-match-2way": [480.3, 203.5],
  "receiving-match-2way-mobile": [562.9, 203.5],
  "receiving-match-3way-mobile": [462.1, 227],
  "receiving-match-3way": [429.8, 227],
};

/** Drawing image loaded normally, with intrinsic dimensions preserving its layout. */
export function LazyImg({ src, style, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const key = src.split("/").pop()?.replace(/\.svg$/, "") ?? "";
  const r = RATIOS[key];
  return (
    <img
      src={src}
      width={r?.[0]}
      height={r?.[1]}
      style={{ aspectRatio: r ? `${r[0]} / ${r[1]}` : undefined, ...style }}
      {...rest}
    />
  );
}
