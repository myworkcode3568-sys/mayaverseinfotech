import { MetadataRoute } from "next";
import { caseStudies, insights } from "@/lib/content";
import { platformDetails, serviceDetails } from "@/lib/content";
import { blogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.mayaverseinfotech.com";
  const staticRoutes = ["", "/services", "/platforms", "/portfolio", "/about", "/careers", "/contact", "/insights", "/blog", "/privacy-policy", "/terms"].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const serviceRoutes = serviceDetails.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 }));
  const platformRoutes = platformDetails.map((p) => ({ url: `${base}/platforms/${p.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 }));
  const caseRoutes = caseStudies.map((c) => ({ url: `${base}/portfolio/${c.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 }));
  const insightRoutes = insights.map((i) => ({ url: `${base}/insights/${i.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }));
  const blogRoutes = blogPosts.map((b) => ({ url: `${base}/blog/${b.slug}`, lastModified: new Date(b.dateModified), changeFrequency: "monthly" as const, priority: b.featured ? 0.8 : 0.7 }));
  return [...staticRoutes, ...serviceRoutes, ...platformRoutes, ...caseRoutes, ...insightRoutes, ...blogRoutes];
}
