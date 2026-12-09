import type { MetadataRoute } from "next";
import { INDEXABLE_ROUTES, SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ROUTES.map((route) => ({
    url: `${SITE_CONFIG.url}${route.path}`,
    lastModified: SITE_CONFIG.lastUpdated,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
