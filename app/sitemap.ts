import { MetadataRoute } from "next";
import { caseStudies, insights } from "@/lib/content";
import { platformDetails, serviceDetails } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.mayaverseinfotech.com";
  const staticRoutes = ["", "/services", "/platforms", "/portfolio", "/about", "/careers", "/contact", "/insights", "/privacy-policy", "/terms"].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const serviceRoutes = serviceDetails.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 }));
  const platformRoutes = platformDetails.map((p) => ({ url: `${base}/platforms/${p.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 }));
  const caseRoutes = caseStudies.map((c) => ({ url: `${base}/portfolio/${c.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 }));
  const insightRoutes = insights.map((i) => ({ url: `${base}/insights/${i.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }));
  return [...staticRoutes, ...serviceRoutes, ...platformRoutes, ...caseRoutes, ...insightRoutes];
}
