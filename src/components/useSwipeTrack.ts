import { useEffect, useRef, useState } from "react";

export function useSwipeTrack() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => {
      const cards = Array.from(element.children);
      let nearest = 0;
      let distance = Infinity;
      cards.forEach((card, index) => {
        const gap = Math.abs(card.getBoundingClientRect().left - element.getBoundingClientRect().left);
        if (gap < distance) { nearest = index; distance = gap; }
      });
      setActive(nearest);
    };
    element.addEventListener("scroll", update, { passive: true });
    return () => element.removeEventListener("scroll", update);
  }, []);
  const go = (index: number) => {
    const element = track.current;
    const card = element?.children[index];
    if (!element || !card) return;
    element.scrollTo({ left: element.scrollLeft + card.getBoundingClientRect().left - element.getBoundingClientRect().left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return { track, active, go };
}