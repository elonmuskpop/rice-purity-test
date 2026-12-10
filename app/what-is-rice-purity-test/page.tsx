import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/what-is-rice-purity-test/";
const PAGE_TITLE = "What Is the Rice Purity Test?";
const PAGE_DESC =
  "A clear, beginner-friendly explanation of the Rice Purity Test, how the 100-question self-assessment works, and why it remains popular among students and adults.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "article",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "What Is the Rice Purity Test?", path: PAGE_PATH },
];

export default function WhatIsRicePurityTestPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: PAGE_TITLE,
            description: PAGE_DESC,
            path: PAGE_PATH,
          }),
          buildArticleSchema({
            title: PAGE_TITLE,
            description: PAGE_DESC,
            path: PAGE_PATH,
          }),
          buildBreadcrumbSchema(BREADCRUMBS),
        ]}
      />

      <ArticleLayout
        title={PAGE_TITLE}
        subtitle="A straightforward introduction to the 100-question checklist, how it works, and what it is (and is not) meant to measure."
        breadcrumbs={BREADCRUMBS}
        readTime="4 min read"
        lastUpdated={SITE_CONFIG.lastUpdated}
        showTestCallout
        related={[
          {
            title: "Rice Purity Test History",
            description:
              "Discover how the questionnaire began at Rice University in 1924 and evolved over a century.",
            href: "/rice-purity-test-history/",
          },
          {
            title: "How Rice Purity Scoring Works",
            description:
              "See the simple 100-minus-checked formula and test different numbers with our calculator.",
            href: "/rice-purity-score/",
          },
        ]}
      >
        <p>
          The <strong>Rice Purity Test</strong> is a self-graded 100-question
          survey that measures a person&apos;s degree of{" "}
          <em>conventional innocence</em> across everyday social, romantic,
          academic, and risk-taking experiences. Rather than grading personality
          traits or intelligence, it simply counts how many items from a
          standardized checklist you have done.
        </p>

        <h2>Key Facts at a Glance</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <th className="bg-slate-50 px-4 py-3 font-semibold text-slate-900">Origin</th>
                <td className="px-4 py-3">Rice University (Houston, Texas)</td>
              </tr>
              <tr>
                <th className="bg-slate-50 px-4 py-3 font-semibold text-slate-900">First Published</th>
                <td className="px-4 py-3">1924 in <em>The Rice Thresher</em> student newspaper</td>
              </tr>
              <tr>
                <th className="bg-slate-50 px-4 py-3 font-semibold text-slate-900">Format</th>
                <td className="px-4 py-3">100 yes-or-no checklist items</td>
              </tr>
              <tr>
                <th className="bg-slate-50 px-4 py-3 font-semibold text-slate-900">Score Scale</th>
                <td className="px-4 py-3">0 to 100 (100 = 0 items checked)</td>
              </tr>
              <tr>
                <th className="bg-slate-50 px-4 py-3 font-semibold text-slate-900">Completion Time</th>
                <td className="px-4 py-3">Approximately 2–3 minutes</td>
              </tr>
              <tr>
                <th className="bg-slate-50 px-4 py-3 font-semibold text-slate-900">Purpose</th>
                <td className="px-4 py-3">Social icebreaker and personal milestone benchmark</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>How the Format Works</h2>
        <p>
          You start with a baseline score of <strong>100</strong>. As you read
          through the 100 yes-or-no statements, you check every box that applies
          to you. Each checked box subtracts 1 point from 100:
        </p>
        <ul>
          <li>
            <strong>Score of 100:</strong> You checked zero items (highest
            possible purity score).
          </li>
          <li>
            <strong>Score of 70:</strong> You checked 30 items on the list.
          </li>
          <li>
            <strong>Score of 0:</strong> You checked all 100 items.
          </li>
        </ul>
        <p>
          Because the scale runs from 0 to 100, a <strong>higher score</strong>{" "}
          indicates fewer checked experiences, while a{" "}
          <strong>lower score</strong> indicates broader—or more adventurous—life
          experience.
        </p>

        <h2>What Topics Do the Questions Cover?</h2>
        <p>
          The modern 100-question version is arranged roughly from mildest to
          boldest. Early items ask about innocent childhood or teenage
          milestones such as holding hands, staying up past midnight, or going on
          a date. Middle items cover social partying, sneaking out, or minor
          rule-breaking, while the final third touches on adult relationships,
          substance use, and legal trouble.
        </p>
        <p>
          You can read a full breakdown of the themes in our{" "}
          <Link
            href="/rice-purity-test-questions/"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            Rice Purity Test Questions overview
          </Link>
          .
        </p>

        <h2>Is It Scientifically Valid?</h2>
        <p>
          No—and it was never intended to be. The Rice Purity Test is a cultural
          tradition and social icebreaker, not a psychological evaluation. Two
          people with identical scores of 65 can have completely different
          backgrounds depending on which 35 boxes they checked.
        </p>
        <p>
          Most participants treat it as a lighthearted benchmark to revisit once
          a year or share among close friends. If you want to see where you land
          right now, you can{" "}
          <a
            href={SITE_CONFIG.primaryTestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            take the Rice Purity Test
          </a>{" "}
          and then check our{" "}
          <Link
            href="/rice-purity-score-meaning/"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            score meaning guide
          </Link>{" "}
          for context.
        </p>
      </ArticleLayout>
    </>
  );
}
