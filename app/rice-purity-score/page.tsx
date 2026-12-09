import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";
import { JsonLd } from "@/components/JsonLd";
import { ScoreLookupWidget } from "@/components/ScoreLookupWidget";
import { createPageMetadata } from "@/lib/seo";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/rice-purity-score/";
const PAGE_TITLE = "How Rice Purity Scoring Works";
const PAGE_DESC =
  "Learn the exact math behind the Rice Purity Test score, why every question carries equal weight, and how to interpret your number from 0 to 100.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "article",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "How Scoring Works", path: PAGE_PATH },
];

export default function RicePurityScorePage() {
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
        subtitle="A simple breakdown of the 100-minus-checked formula, equal weighting, and an interactive lookup tool."
        breadcrumbs={BREADCRUMBS}
        readTime="4 min read"
        lastUpdated={SITE_CONFIG.lastUpdated}
        related={[
          {
            title: "Rice Purity Score Meaning",
            description:
              "Detailed breakdown of every score bracket from 0–29 up to 95–100.",
            href: "/rice-purity-score-meaning/",
          },
          {
            title: "Frequently Asked Questions",
            description:
              "Answers on average scores, ties, and whether partial credit exists.",
            href: "/faq/",
          },
        ]}
      >
        <p>
          One reason the Rice Purity Test has endured for so long is that its
          scoring system is completely transparent. There are no hidden
          algorithms, weighted multipliers, or secret bonus points.
        </p>

        <h2>The Scoring Formula</h2>
        <p>
          Every item on the 100-question list is worth exactly{" "}
          <strong>1 point</strong>. Your final score is calculated as:
        </p>
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-center font-mono text-base font-bold text-blue-900">
          Purity Score = 100 &minus; (Number of Checked Boxes)
        </div>
        <p>
          For example, if you check 18 items, your score is <strong>82</strong>.
          If you check 47 items, your score is <strong>53</strong>.
        </p>

        <ScoreLookupWidget />

        <h2>Why Every Question Has Equal Weight</h2>
        <p>
          In the classic 100-question format, holding hands (near the top of the
          list) subtracts the exact same 1 point as getting arrested (near the
          bottom). Because of this equal-weight design, your score reflects{" "}
          <em>quantity</em> of experiences rather than their severity.
        </p>
        <p>
          That is why two people can both score a 72 while having very different
          lifestyles—one may have checked mostly dating and mild party items,
          while another checked fewer romantic items but more rule-breaking
          items.
        </p>

        <h2>Does Order Matter?</h2>
        <p>
          The order of the questions does not change the math, but it serves a
          narrative purpose: items are grouped so that mild, everyday
          experiences appear first, and rarer or more intense experiences appear
          near the end.
        </p>
        <p>
          Haven&apos;t tallied your own number yet? You can{" "}
          <a
            href={SITE_CONFIG.primaryTestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            take the Rice Purity Test
          </a>{" "}
          in about two minutes, then read our{" "}
          <Link
            href="/rice-purity-score-meaning/"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            Rice Purity score meaning
          </Link>{" "}
          guide to see what your bracket typically represents.
        </p>
      </ArticleLayout>
    </>
  );
}
