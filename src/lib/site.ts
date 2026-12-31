export const PI_LAB_URL = "https://www.thepilab.in";
export const CONTACT_EMAIL = "hello@thepilab.in";

/** The head tags every page sets for itself. */
export function pageMeta(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
