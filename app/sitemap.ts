import type { MetadataRoute } from "next"

import { isMaintenanceActive, isPageHidden } from "@/lib/maintenance"
import { publicPagePaths, siteUrl } from "@/lib/site-metadata"

export default function sitemap(): MetadataRoute.Sitemap {
  const maintenanceActive = isMaintenanceActive()
  return publicPagePaths
    .filter((path) => !maintenanceActive || !isPageHidden(path))
    .map((path) => ({ url: new URL(path, siteUrl).href }))
}
