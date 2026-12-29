import { useEffect } from "react";

type HeadMeta = {
  title: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  robots?: string;
};

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMetaTag(attr: "name" | "property", key: string) {
  document.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

// Client-side replacement for TanStack Start's route `head()`: sets document.title
// and the per-page meta tags each route previously declared server-side.
export function useDocumentHead(meta: HeadMeta) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = meta.title;

    setMetaTag("property", "og:title", meta.ogTitle ?? meta.title);
    if (meta.description) {
      setMetaTag("name", "description", meta.description);
      setMetaTag("property", "og:description", meta.ogDescription ?? meta.description);
    }
    setMetaTag("property", "og:type", "website");
    setMetaTag("name", "twitter:card", "summary_large_image");
    if (meta.ogImage) {
      setMetaTag("property", "og:image", meta.ogImage);
      setMetaTag("name", "twitter:image", meta.ogImage);
    }
    if (meta.robots) {
      setMetaTag("name", "robots", meta.robots);
    } else {
      removeMetaTag("name", "robots");
    }

    return () => {
      document.title = previousTitle;
    };
  }, [meta.title, meta.description, meta.ogTitle, meta.ogDescription, meta.ogImage, meta.robots]);
}
