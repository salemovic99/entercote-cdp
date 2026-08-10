import type { MetadataRoute } from "next";

import { locales, localeTags } from "@/i18n/config";
import { href, routes } from "@/i18n/routing";
import { siteUrl } from "@/lib/seo";

/**
 * Sitemap covering every route in every locale, with `alternates.languages` so
 * search engines see the two locales as translations of one another rather
 * than as duplicates.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    Object.values(routes).map((path) => ({
      url: `${siteUrl}${href(locale, path)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((candidate) => [localeTags[candidate], `${siteUrl}${href(candidate, path)}`]),
        ),
      },
    })),
  );
}
