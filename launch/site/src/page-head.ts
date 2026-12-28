import { SITE_URL } from "./content";

type PageHead = {
  /** Path from the site root, for example "/bar-mitzva". */
  path: string;
  title: string;
  description: string;
  /** Social card, 1200x630, in public/. Previews in WhatsApp and Facebook need the full address. */
  image: string;
  imageAlt: string;
};

/** Canonical link and og:url for one page. */
export function canonicalHead(path: string) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [{ property: "og:url", content: url }],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Title, description, social tags and canonical of an inner page. Everything else comes from the root route. */
export function pageHead({ path, title, description, image, imageAlt }: PageHead) {
  const { meta, links } = canonicalHead(path);
  const imageUrl = `${SITE_URL}${image}`;
  return {
    meta: [
      ...meta,
      { title: `${title} | שיר לרגע` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links,
  };
}
