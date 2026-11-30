import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/Shell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms — Sanyya" },
      { name: "description", content: "Terms of service for Sanyya Systems, Inc." },
      { property: "og:title", content: "Terms — Sanyya" },
      { property: "og:description", content: "Terms of service for Sanyya Systems, Inc." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.sanyya.ai/og/home.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.sanyya.ai/og/home.png" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return <PageTitle label="LEGAL / TERMS" title="Terms" />;
}
