import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { RelatedResources } from "@/components/RelatedResources";
import { createPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildWebPageSchema,
  type FAQEntry,
} from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/faq/";
const PAGE_TITLE = "Frequently Asked Questions About the Rice Purity Test";
const PAGE_DESC =
  "Clear, accurate answers to the most common questions about the Rice Purity Test, including average scores, privacy, retakes, and its Rice University origins.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "website",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "FAQ", path: PAGE_PATH },
];

const FAQS: FAQEntry[] = [
  {
    question: "What is a normal or average Rice Purity Test score?",
    answer:
      "There is no single official global average because responses are self-reported and vary widely by age. In informal college surveys, many young adults score between 55 and 80, while high school students often score between 75 and 95.",
  },
  {
    question: "Is a higher or lower Rice Purity score better?",
    answer:
      "Neither is inherently better. A higher score (closer to 100) simply means you have checked fewer items on the list, while a lower score means you have checked more. The test is meant for lighthearted self-reflection, not moral judgment.",
  },
  {
    question: "How long does it take to complete the test?",
    answer:
      "Most people finish all 100 yes-or-no checkboxes in two to three minutes.",
  },
  {
    question: "Is the Rice Purity Test officially run by Rice University?",
    answer:
      "The original concept began in 1924 in Rice University's student newspaper, The Rice Thresher, and evolved through campus traditions. However, modern online versions of the test are hosted independently and are not official university admissions or academic tools.",
  },
  {
    question: "Are my answers saved or shared when I take the test?",
    answer:
      "On reputable online versions, the score is calculated directly in your browser without requiring an account, name, or login. Always check a site's privacy policy if you are unsure.",
  },
  {
    question: "Can you retake the Rice Purity Test later?",
    answer:
      "Yes. Many people retake the checklist once a year—such as before starting college and again before graduating—to see how their score changes over time.",
  },
  {
    question: "What does a score of 100 or 0 mean?",
    answer:
      "A score of 100 means zero boxes were checked. A score of 0 means all 100 boxes were checked, which is extremely rare because the bottom of the list includes uncommon legal and high-risk scenarios.",
  },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: PAGE_TITLE,
            description: PAGE_DESC,
            path: PAGE_PATH,
          }),
          buildBreadcrumbSchema(BREADCRUMBS),
          buildFAQSchema(FAQS),
        ]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={BREADCRUMBS} />

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
          <header className="border-b border-slate-200 pb-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {PAGE_TITLE}
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-slate-600">
              Quick, straightforward answers to common questions about scoring,
              privacy, origins, and what your number reflects.
            </p>
          </header>

          <div className="mt-8">
            <FaqAccordion items={FAQS} />
          </div>

          <p className="mt-8 text-base leading-relaxed text-slate-600">
            Still curious where you stand? You can{" "}
            <a
              href={SITE_CONFIG.primaryTestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
            >
              take the Rice Purity Test
            </a>{" "}
            yourself, or browse our{" "}
            <Link
              href="/rice-purity-score-meaning/"
              className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
            >
              score meaning guide
            </Link>{" "}
            for a detailed breakdown of each tier.
          </p>

          <RelatedResources
            items={[
              {
                title: "What Is the Rice Purity Test?",
                description:
                  "A complete introduction to the 100-question checklist and its purpose.",
                href: "/what-is-rice-purity-test/",
              },
              {
                title: "How Scoring Works",
                description:
                  "Interactive score calculator and explanation of equal-weight scoring.",
                href: "/rice-purity-score/",
              },
            ]}
          />
        </div>
      </div>
    </>
  );
}
