import { useEffect } from "react";
import { siteConfig } from "@/lib/siteConfig";

export function PageMeta({ title, description }: { title?: string; description?: string }) {
  useEffect(() => {
    document.title = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
    const descContent = description ?? siteConfig.tagline;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = descContent;
  }, [title, description]);

  return null;
}
