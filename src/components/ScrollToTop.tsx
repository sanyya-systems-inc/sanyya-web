import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";

export function ScrollToTop() {
  const router = useRouter();
  const location = useRouterState({ select: (state) => state.location });
  const previous = useRef(location);
  const navigation = useRef("PUSH");

  useLayoutEffect(() => router.history.subscribe(({ action }) => {
    navigation.current = action.type;
  }), [router]);

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = location;
    // Hash-only clicks stay local; history traversal belongs to the router's
    // scroll cache, not this reset (including Back/Forward across routes).
    if (from === location || (from.pathname === location.pathname && from.searchStr === location.searchStr)) return;
    if (navigation.current !== "PUSH" && navigation.current !== "REPLACE") return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);

  useLayoutEffect(() => {
    function scrollAnchor(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || !url.hash) return;
      let id: string;
      try { id = decodeURIComponent(url.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      void router.navigate({ hash: id, hashScrollIntoView: false, resetScroll: false });
      target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
    document.addEventListener("click", scrollAnchor);
    return () => document.removeEventListener("click", scrollAnchor);
  }, [router]);

  return null;
}

export function NavigationScroll({ children }: { children: ReactNode }) {
  return <><ScrollToTop />{children}</>;
}