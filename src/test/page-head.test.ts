import { describe, expect, it } from "vitest";
import { pageHead } from "@/lib/page-head";

describe("marketing page metadata", () => {
  it.each([
    ["/", "/og/home.png"],
    ["/receiving", "/og/receiving.png"],
    ["/inventory", "/og/inventory.png"],
    ["/ordering", "/og/ordering.png"],
    ["/about", "/og/about.png"],
  ])("self-references %s on the production domain", (path, image) => {
    const { meta, links } = pageHead({ path, image, title: "Title", description: "Description" });
    expect(links).toEqual([{ rel: "canonical", href: `https://www.sanyya.ai${path}` }]);
    expect(meta).toContainEqual({ property: "og:url", content: `https://www.sanyya.ai${path}` });
    expect(meta).toContainEqual({ property: "og:image", content: `https://www.sanyya.ai${image}` });
    expect(meta).toContainEqual({ name: "twitter:image", content: `https://www.sanyya.ai${image}` });
  });

  it("declares 1200 by 630 website previews with large Twitter cards", () => {
    const { meta } = pageHead({ path: "/", image: "/og/home.png", title: "Title", description: "Description" });
    expect(meta).toContainEqual({ property: "og:image:width", content: "1200" });
    expect(meta).toContainEqual({ property: "og:image:height", content: "630" });
    expect(meta).toContainEqual({ property: "og:type", content: "website" });
    expect(meta).toContainEqual({ name: "twitter:card", content: "summary_large_image" });
  });
});