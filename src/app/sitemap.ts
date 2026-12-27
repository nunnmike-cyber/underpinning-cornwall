import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { AREAS } from "@/data/areas";
import { GUIDES } from "@/data/guides";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const lastModified = new Date("2026-12-27");
  const staticPaths = ["/", "/services", "/areas", "/guides", "/get-a-quote", "/privacy"];

  return [
    ...staticPaths.map((path) => ({
      url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
    })),
    ...SERVICES.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...AREAS.map((area) => ({
      url: `${SITE_URL}/areas/${area.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: area.slug === "truro" ? 0.9 : 0.8,
    })),
    ...GUIDES.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
