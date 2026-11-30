import type { ReactNode } from "react";
import { useMediaQuery } from "@mantine/hooks";

/** Mount only the layout for this viewport; mobile never mounts a pinned app window. */
export function OrderingResponsive({ mobile, desktop }: { mobile: ReactNode; desktop: ReactNode }) {
  const small = useMediaQuery("(max-width: 767px)", false);
  return small ? mobile : desktop;
}