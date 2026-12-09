import { SITE_CONFIG } from "./site-config";
import { getCanonicalUrl } from "./seo";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.url}/og-image.png`,
      width: 1200,
      height: 630,
    },
    description: SITE_CONFIG.description,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    url: `${SITE_CONFIG.url}/`,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    inLanguage: "en-US",
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
  };
}

export function buildWebPageSchema({
  title,
  description,
  path,
  dateModified = SITE_CONFIG.lastUpdated,
}: {
  title: string;
  description: string;
  path: string;
  dateModified?: string;
}) {
  const url = getCanonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en-US",
    dateModified,
    isPartOf: {
      "@id": `${SITE_CONFIG.url}/#website`,
    },
  };
}

export function buildArticleSchema({
  title,
  description,
  path,
  datePublished = "2026-01-15",
  dateModified = SITE_CONFIG.lastUpdated,
}: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = getCanonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    url,
    mainEntityOfPage: {
      "@id": `${url}#webpage`,
    },
    datePublished,
    dateModified,
    inLanguage: "en-US",
    image: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.url}/og-image.png`,
      width: 1200,
      height: 630,
    },
    author: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
    },
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}

export function buildFAQSchema(faqs: FAQEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
