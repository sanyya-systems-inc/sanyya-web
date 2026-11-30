type PageHeadOptions = {
  path: string;
  image?: string;
  title: string;
  description: string;
};

/** Build leaf-page metadata without adding shared-layout canonical tags. */
export function pageHead({ path, image, title, description }: PageHeadOptions) {
  const url = `https://www.sanyya.ai${path}`;
  const imageUrl = image ? `https://www.sanyya.ai${image}` : undefined;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      ...(imageUrl ? [
        { property: "og:image", content: imageUrl },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
      ] : []),
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(imageUrl ? [{ name: "twitter:image", content: imageUrl }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}