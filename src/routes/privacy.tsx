import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/Shell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Sanyya" },
      { name: "description", content: "How Sanyya Systems, Inc. handles your data." },
      { property: "og:title", content: "Privacy — Sanyya" },
      { property: "og:description", content: "How Sanyya Systems, Inc. handles your data." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.sanyya.ai/og/home.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.sanyya.ai/og/home.png" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return <PageTitle label="LEGAL / PRIVACY" title="Privacy" />;
}
