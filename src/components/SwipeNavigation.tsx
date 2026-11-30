import { UnstyledButton } from "@mantine/core";
import c from "./SwipeNavigation.module.css";

export function SwipeNavigation({ labels, active, onSelect }: { labels: string[]; active: number; onSelect: (index: number) => void }) {
  return <div className={c["nav"]}>
    <div className={c["dots"]}>{labels.map((label, index) => <UnstyledButton key={label} className={c["dot"] ?? ""} aria-label={`Show ${label}`} aria-current={index === active ? "true" : "false"} onClick={() => onSelect(index)} />)}</div>
    <span className={c["count"]} aria-live="polite">{active + 1} / {labels.length}{active < labels.length - 1 ? " →" : ""}</span>
  </div>;
}