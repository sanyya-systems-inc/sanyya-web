import { describe, expect, it } from "vitest";

import { Route as rootRoute } from "@/routes/__root";
import { Route as privacyRoute } from "@/routes/legal.privacy";
import { Route as termsRoute } from "@/routes/legal.terms";
import { Route as legacyPrivacyRoute } from "@/routes/privacy";
import { Route as legacyTermsRoute } from "@/routes/terms";

type HeadResult = {
  meta?: Array<Record<string, string>>;
};

function head(route: { options: unknown }): HeadResult {
  const options = route.options as { head: () => HeadResult };
  return options.head();
}

describe("Route sharing metadata", () => {
  it("uses the receiving-layer wording for the root default title", () => {
    expect(head(rootRoute).meta).toContainEqual({
      title: "Sanyya: the receiving layer for physical spend",
    });
  });

  it.each([
    ["/legal/terms", termsRoute],
    ["/legal/privacy", privacyRoute],
    ["/terms", legacyTermsRoute],
    ["/privacy", legacyPrivacyRoute],
  ])("uses the absolute Home sharing image on %s", (_path, route) => {
    const meta = head(route).meta;
    expect(meta).toContainEqual({
      property: "og:image",
      content: "https://www.sanyya.ai/og/home.png",
    });
    expect(meta).toContainEqual({
      name: "twitter:image",
      content: "https://www.sanyya.ai/og/home.png",
    });
  });
});
