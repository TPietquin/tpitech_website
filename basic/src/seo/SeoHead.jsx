import { useEffect } from "react";
import { createLocalBusinessJsonLd, createMeta } from "./metaConfig";

const ensureMeta = (name, content, isProperty = false) => {
  if (!content) return;
  const selector = isProperty
    ? `meta[property="${name}"]`
    : `meta[name="${name}"]`;
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    if (isProperty) {
      tag.setAttribute("property", name);
    } else {
      tag.setAttribute("name", name);
    }
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
};

export function SeoHead({ brand, business, seo }) {
  useEffect(() => {
    const meta = createMeta({ brand, business, seo });

    document.documentElement.lang = "fr";
    document.title = meta.title;

    ensureMeta("description", meta.description);
    ensureMeta("og:title", meta.title, true);
    ensureMeta("og:description", meta.description, true);
    ensureMeta("og:type", "website", true);
    ensureMeta("og:url", meta.url, true);
    ensureMeta("og:image", meta.ogImage, true);
    ensureMeta("og:site_name", meta.siteName, true);

    ensureMeta("twitter:card", "summary_large_image");
    ensureMeta("twitter:title", meta.title);
    ensureMeta("twitter:description", meta.description);
    ensureMeta("twitter:image", meta.ogImage);

    const jsonLd = createLocalBusinessJsonLd({ brand, business });
    const scriptId = "tpitech-localbusiness-jsonld";
    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(jsonLd);
  }, [brand, business, seo]);

  return null;
}
