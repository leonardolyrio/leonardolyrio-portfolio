import { useEffect } from "react";

interface PageSEOProps {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  path: string;
}

function upsertMeta(
  selector: string,
  attrName: "name" | "property",
  attrValue: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]`,
  );
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export function PageSEO({
  title,
  description,
  ogTitle,
  ogDescription,
  path,
}: PageSEOProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");
    const canonicalUrl = `${origin}${normalizedPath}`;
    const imageUrl = `${origin}/og-image.webp`;
    const resolvedOgTitle = ogTitle ?? title;
    const resolvedOgDescription = ogDescription ?? description;

    document.title = title;
    upsertLink("canonical", canonicalUrl);

    upsertMeta('meta[name="description"]', "name", "description", description);
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    upsertMeta(
      'meta[property="og:title"]',
      "property",
      "og:title",
      resolvedOgTitle,
    );
    upsertMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      resolvedOgDescription,
    );
    upsertMeta('meta[property="og:image"]', "property", "og:image", imageUrl);

    upsertMeta('meta[name="twitter:url"]', "name", "twitter:url", canonicalUrl);
    upsertMeta(
      'meta[name="twitter:title"]',
      "name",
      "twitter:title",
      resolvedOgTitle,
    );
    upsertMeta(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      resolvedOgDescription,
    );
    upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", imageUrl);
  }, [title, description, ogTitle, ogDescription, path]);

  return null;
}
