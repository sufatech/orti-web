import type { MetadataRoute } from "next";
import { publicPages } from "@/lib/pages";
import { absoluteUrl, alternateLanguages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.flatMap((page) => {
    const languages = alternateLanguages(page);
    return Object.values(page.meta).map((meta) => ({
      url: absoluteUrl(meta.path),
      ...(page.lastModified && { lastModified: page.lastModified }),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });
}
