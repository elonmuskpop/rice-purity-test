export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.CF_PAGES_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "https://rice-purity-test.baigawami514.workers.dev";

  return raw.replace(/\/+$/, "");
}

export const SITE_CONFIG = {
  name: "Rice Purity Guide",
  shortName: "Rice Purity Guide",
  tagline: "Independent History, Scoring & Meaning Resource",
  description:
    "An independent, well-researched informational guide covering the Rice Purity Test, its campus origins, 100-question format, scoring system, and score interpretations.",
  url: resolveSiteUrl(),
  primaryTestUrl: "https://ricepuritytext.com/",
  contactEmail: "hello@YOUR-DOMAIN.com",
  lastUpdated: "2026-12-09",
  locale: "en_US",
} as const;

export const HEADER_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "What Is It?", href: "/what-is-rice-purity-test/" },
  { label: "History", href: "/rice-purity-test-history/" },
  { label: "Scoring", href: "/rice-purity-score/" },
  { label: "Score Meaning", href: "/rice-purity-score-meaning/" },
  { label: "Questions", href: "/rice-purity-test-questions/" },
  { label: "FAQ", href: "/faq/" },
];

export const FOOTER_GUIDE_LINKS: NavItem[] = [
  { label: "What Is Rice Purity Test?", href: "/what-is-rice-purity-test/" },
  { label: "Rice Purity Test History", href: "/rice-purity-test-history/" },
  { label: "How Scoring Works", href: "/rice-purity-score/" },
  { label: "Score Meaning & Tiers", href: "/rice-purity-score-meaning/" },
  { label: "Test Questions Overview", href: "/rice-purity-test-questions/" },
  { label: "Frequently Asked Questions", href: "/faq/" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "About Us", href: "/about/" },
  { label: "Contact Us", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
];

export const INDEXABLE_ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  {
    path: "/what-is-rice-purity-test/",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/rice-purity-test-history/",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/rice-purity-score/",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/rice-purity-score-meaning/",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/rice-purity-test-questions/",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  { path: "/faq/", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/about/", priority: 0.6, changeFrequency: "yearly" as const },
  { path: "/contact/", priority: 0.5, changeFrequency: "yearly" as const },
];
