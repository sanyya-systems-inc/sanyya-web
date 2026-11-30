import { Section } from "@/components/Section";
import figArrives from "@/assets/figures/receiving-anything-that-arrives.svg.asset.json";
import { LazyImg } from "@/components/LazyImg";
import raw from "./Statement.module.css";

const c = raw as Record<string, string>;

/** Manual desktop/tablet line breaks; wraps naturally on mobile. */
const LINES = [
  "Every packing slip becomes a verified record.",
  "In seconds. From any vendor.",
  "For anything that arrives.",
];
const WORDS = LINES.join(" ").split(" ");
/** Key phrases end at #F4F3F7; connecting words end at #6B6878. */
const KEY = new Set([1, 2, 5, 6, 7, 8, 10, 11, 13, 14, 15]);

const CONNECTING = "#6B6878";
const KEY_COLOR = "#F4F3F7";

const finalColor = (i: number) => (KEY.has(i) ? KEY_COLOR : CONNECTING);

export function Statement() {
  let wi = 0;
  return (
    <Section className={c["statementSection"] ?? ""}>
      <div className={c["statement"] ?? ""}>
        <p className={c["text"] ?? ""}>
          {LINES.map((line, li) => (
            <span key={li}>
              {li > 0 && <br className={c["br"] ?? ""} />}
              {line.split(" ").map((word) => {
                const i = wi++;
                return (
                  <span key={i}>
                    {i > 0 && " "}
                    <span style={{ color: finalColor(i) }}>{word}</span>
                  </span>
                );
              })}
            </span>
          ))}
        </p>
        <div className={c["figWrap"] ?? ""}>
          <LazyImg src={figArrives.url} alt="" className={c["fig"] ?? ""} />
        </div>
      </div>
    </Section>
  );
}
