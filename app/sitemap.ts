import { MetadataRoute } from "next";
import { SERVICE_SLUGS } from "./lib/service-pages";

// Canonical domain (no www) — matches metadataBase in app/[lang]/layout.tsx.
const baseUrl = "https://shahardahan.com";
const languages = ["en", "he"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Public, indexable pages (path is appended after the locale).
  const pages = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    ...SERVICE_SLUGS.map((slug) => ({
      path: `/${slug}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  // Emit one entry per locale, each carrying the full set of hreflang
  // alternates (incl. x-default) so Google treats /en and /he as the same
  // page in two languages.
  return pages.flatMap((page) => {
    const alternates = {
      languages: {
        en: `${baseUrl}/en${page.path}`,
        he: `${baseUrl}/he${page.path}`,
        "x-default": `${baseUrl}/en${page.path}`,
      },
    };

    return languages.map((lang) => ({
      url: `${baseUrl}/${lang}${page.path}`,
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates,
    }));
  });
}
