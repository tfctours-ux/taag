import type { Metadata } from "next";
import type { FAQItem } from "@/lib/site-content";
import {
  associationContactDirectory,
  associationName,
  associationShortName,
  siteDescription,
} from "@/lib/site-content";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  image?: string;
};

export const siteUrl = associationContactDirectory.website.replace(/\/$/, "");
export const defaultOgImagePath = "/brand/taag-logo.webp";

export function absoluteUrl(path = "/") {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return new URL(path.startsWith("/") ? path : `/${path}`, siteUrl).toString();
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  image = defaultOgImagePath,
}: MetadataInput): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: associationShortName,
      locale: "en_PK",
      type,
      images: [
        {
          url: absoluteUrl(image),
          width: 1200,
          height: 630,
          alt: `${associationName} official website identity`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: associationName,
    alternateName: associationShortName,
    url: siteUrl,
    logo: absoluteUrl("/brand/taag-logo.webp"),
    description: siteDescription,
    email: associationContactDirectory.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gujranwala",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Gujranwala, Punjab, Pakistan",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: associationContactDirectory.email,
        url: siteUrl,
        areaServed: "PK",
        availableLanguage: ["en", "ur"],
      },
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: associationName,
    alternateName: associationShortName,
    url: siteUrl,
    description: siteDescription,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}

type WebPageSchemaInput = {
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
};

type ServiceSchemaInput = {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  audience: string[];
};

type ArticleSchemaInput = {
  path: string;
  headline: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  articleSection?: string;
  keywords?: string[];
  mentions?: string[];
};

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getFaqSchema(items: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getWebPageSchema({
  path,
  title,
  description,
  type = "WebPage",
}: WebPageSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: title,
    description,
    inLanguage: "en-PK",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
    primaryImageOfPage: absoluteUrl(defaultOgImagePath),
  };
}

export function getServiceSchema({
  path,
  name,
  description,
  serviceType,
  audience,
}: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: {
      "@id": `${siteUrl}/#organization`,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Gujranwala, Punjab, Pakistan",
    },
    audience: audience.map((item) => ({
      "@type": "Audience",
      audienceType: item,
    })),
  };
}

function toIsoDate(date?: string) {
  if (!date) return undefined;

  return new Date(`${date}T00:00:00+05:00`).toISOString();
}

export function getArticleSchema({
  path,
  headline,
  description,
  image = defaultOgImagePath,
  datePublished,
  dateModified,
  articleSection,
  keywords = [],
  mentions = [],
}: ArticleSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#article`,
    headline,
    description,
    url: absoluteUrl(path),
    inLanguage: "en-PK",
    mainEntityOfPage: {
      "@id": `${absoluteUrl(path)}#webpage`,
    },
    image: [absoluteUrl(image)],
    author: {
      "@id": `${siteUrl}/#organization`,
    },
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
    ...(articleSection ? { articleSection } : {}),
    ...(keywords.length ? { keywords } : {}),
    ...(mentions.length
      ? {
          mentions: mentions.map((item) => ({
            "@type": "Thing",
            name: item,
          })),
        }
      : {}),
    ...(toIsoDate(datePublished) ? { datePublished: toIsoDate(datePublished) } : {}),
    ...(toIsoDate(dateModified ?? datePublished)
      ? { dateModified: toIsoDate(dateModified ?? datePublished) }
      : {}),
  };
}
