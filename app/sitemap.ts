import type { MetadataRoute } from "next";
import { mediaCoverageTopics } from "@/lib/media-coverage";
import { membershipDetails, serviceDetails } from "@/lib/site-content";
import { siteUrl } from "@/lib/seo";

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/media-coverage", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/president", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/membership", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/elections", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const membershipRoutes = membershipDetails.map((detail) => ({
    url: `${siteUrl}${detail.href}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: detail.slug === "members-verification" ? 0.85 : 0.8,
  }));

  const serviceRoutes = serviceDetails.map((detail) => ({
    url: `${siteUrl}${detail.href}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: detail.slug === "customer-complain" ? 0.85 : 0.8,
  }));

  const mediaCoverageRoutes = mediaCoverageTopics.map((topic) => ({
    url: `${siteUrl}/media-coverage/${topic.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: topic.slug === "petroleum-pricing-statement" ? 0.85 : 0.75,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...membershipRoutes,
    ...mediaCoverageRoutes,
    ...serviceRoutes,
  ];
}
