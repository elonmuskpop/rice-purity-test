import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";
import { InteractiveTestSection } from "@/components/InteractiveTestSection";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/rice-purity-test-questions/";
const PAGE_TITLE = "Rice Purity Test Questions: Structure & Categories";
const PAGE_DESC =
  "An editorial overview of how the 100 Rice Purity Test questions are organized—from mild social and romantic milestones to risk-taking and legal prompts.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "article",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Test Questions", path: PAGE_PATH },
];

const CATEGORIES = [
  {
    section: "Questions 1 – 20: Everyday Affection & Innocence",
    summary:
      "The opening block focuses on harmless milestones almost everyone encounters at some point—such as holding hands romantically, going on a date, kissing, or staying up all night.",
  },
  {
    section: "Questions 21 – 45: Social Life & Mild Rule-Breaking",
    summary:
      "The second quarter shifts toward teenage and college social independence: sneaking out, attending parties, mild pranks, academic dishonesty, or breaking curfew.",
  },
  {
    section: "Questions 46 – 75: Relationships, Intimacy & Substances",
    summary:
      "The middle-to-late section covers adult romantic intimacy, alcohol and recreational substance experimentation, and more serious relationship boundaries.",
  },
  {
    section: "Questions 76 – 100: High-Risk & Legal Territory",
    summary:
      "The final quarter contains the rarest items on the list, including run-ins with law enforcement, property damage, and extreme or taboo experiences that most test-takers leave unchecked.",
  },
];

export default function QuestionsOverviewPage() {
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
        subtitle="How the 100 yes-or-no prompts are grouped and why the checklist escalates from mild to extreme."
        breadcrumbs={BREADCRUMBS}
        readTime="4 min read"
        lastUpdated={SITE_CONFIG.lastUpdated}
        showTestCallout
        related={[
          {
            title: "Rice Purity Test History",
            description:
              "Learn how students updated the question list over the past century.",
            href: "/rice-purity-test-history/",
          },
          {
            title: "Rice Purity Score Meaning",
            description:
              "Find out what your final count out of 100 means across five tiers.",
            href: "/rice-purity-score-meaning/",
          },
        ]}
      >
        <p>
          The modern Rice Purity Test is famous for its{" "}
          <strong>progressive structure</strong>. Rather than scrambling
          questions randomly, the 100 prompts are intentionally ordered from
          everyday innocence at #1 to increasingly bold, risky, or rare
          experiences by #100.
        </p>

        <h2>The Four Main Question Tiers</h2>
        <div className="space-y-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.section}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
            >
              <h3 className="m-0 text-base font-bold text-slate-900">
                {cat.section}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {cat.summary}
              </p>
            </div>
          ))}
        </div>

        <h2>Try a 20-Item Interactive Sample</h2>
        <p>
          Want to see how questions from each tier affect your score before
          taking the full 100-item checklist? Try this quick preview:
        </p>
        <InteractiveTestSection />

        <h2>Why Some Questions Feel Outdated</h2>
        <p>
          Because the widely circulated 100-question version stabilized in the
          late 1990s and early 2000s, a few phrases reflect pre-smartphone
          college culture. Even so, its core themes—relationships, peer
          pressure, curiosity, and boundaries—remain instantly recognizable to
          each new generation.
        </p>

        <h2>Tips Before Taking the Checklist</h2>
        <ul>
          <li>
            <strong>Answer honestly for yourself:</strong> The score only makes
            sense as a personal benchmark if you read each prompt literally.
          </li>
          <li>
            <strong>Skip sharing if you prefer privacy:</strong> You never have
            to post your score publicly—many people take it purely out of
            curiosity.
          </li>
          <li>
            <strong>Understand the math:</strong> Remember that every checked
            box subtracts 1 point equally, as explained in our{" "}
            <Link
              href="/rice-purity-score/"
              className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
            >
              scoring guide
            </Link>
            .
          </li>
        </ul>
      </ArticleLayout>
    </>
  );
}
