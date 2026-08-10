import type { MetadataRoute } from "next";

import { locales, localeTags } from "@/i18n/config";
import { href } from "@/i18n/routing";
import { siteUrl } from "@/lib/seo";

/**
 * The site is a single page per locale, so the sitemap has one entry each.
 * `alternates.languages` marks them as translations of one another rather
 * than as duplicate content.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${siteUrl}${href(locale)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: {
      languages: Object.fromEntries(
        locales.map((candidate) => [localeTags[candidate], `${siteUrl}${href(candidate)}`]),
      ),
    },
  }));
}
