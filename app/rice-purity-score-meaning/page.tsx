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

const PAGE_PATH = "/rice-purity-score-meaning/";
const PAGE_TITLE = "Rice Purity Score Meaning: What Every Range Reflects";
const PAGE_DESC =
  "Understand what Rice Purity Test scores from 0 to 100 mean, including typical college averages, high vs. low score brackets, and why scores change over time.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "article",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Score Meaning", path: PAGE_PATH },
];

const SCORE_TIERS = [
  {
    range: "95 – 100",
    title: "Very High Purity / Ultra-Sheltered",
    description:
      "Checking 0 to 5 boxes means you have avoided almost every romantic, rebellious, or adult milestone on the list. This is very common among younger teens, people with strict personal or religious values, and quiet homebodies.",
  },
  {
    range: "80 – 94",
    title: "High Purity / Mild Experience",
    description:
      "Scores in the 80s and low 90s typically reflect normal early dating milestones (holding hands, kissing, a relationship) or minor teenage rule-bending without venturing into partying or risky behavior.",
  },
  {
    range: "55 – 79",
    title: "Average Young Adult Range",
    description:
      "Many college students and twenty-somethings fall into this middle band. It generally represents a mix of social gatherings, relationships, occasional rule-breaking, and everyday adulthood.",
  },
  {
    range: "30 – 54",
    title: "Adventurous / Broad Experience",
    description:
      "Scoring below 55 means you have checked roughly half or more of the 100 items. This usually points to an active nightlife, extensive dating history, or bold personal experimentation.",
  },
  {
    range: "0 – 29",
    title: "Rare / Extreme Low Score",
    description:
      "Checking 71 or more items requires crossing off not only social and romantic prompts, but also most of the rare legal, substance, and high-risk items near the end of the questionnaire.",
  },
];

export default function ScoreMeaningPage() {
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
        subtitle="A balanced, judgment-free look at what each Rice Purity score bracket represents and why numbers naturally drop with age."
        breadcrumbs={BREADCRUMBS}
        readTime="5 min read"
        lastUpdated={SITE_CONFIG.lastUpdated}
        showTestCallout
        related={[
          {
            title: "How Rice Purity Scoring Works",
            description:
              "Try our interactive score slider and review the 100-minus-checked math.",
            href: "/rice-purity-score/",
          },
          {
            title: "Rice Purity Test Questions",
            description:
              "See how the 100 questions are organized by theme and intensity.",
            href: "/rice-purity-test-questions/",
          },
        ]}
      >
        <p>
          Once you finish the checklist and get a number between 0 and 100, the
          first question most people ask is:{" "}
          <em>&ldquo;Is my score normal?&rdquo;</em> Because the test spans
          everything from innocent childhood moments to serious adult risks,
          your score depends heavily on your age, lifestyle, and social circle.
        </p>

        <h2>Score Ranges Explained</h2>
        <div className="space-y-4">
          {SCORE_TIERS.map((tier) => (
            <div
              key={tier.range}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="m-0 text-lg font-bold text-slate-900">
                  {tier.title}
                </h3>
                <span className="rounded-full bg-blue-100 px-3 py-0.5 text-xs font-bold text-blue-800">
                  Score {tier.range}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {tier.description}
              </p>
            </div>
          ))}
        </div>

        <h2>Why Scores Change Over Time</h2>
        <p>
          Unlike personality tests where your type stays relatively stable, a
          Rice Purity score can <strong>only stay the same or go down</strong>{" "}
          as you get older—because once you have experienced an item, it
          remains checked. A high school senior scoring 88 might comfortably
          score 62 by the time they graduate from college.
        </p>

        <h2>Typical Score Ranges by Life Stage</h2>
        <p>
          While there is no official global database, informal student surveys
          commonly show scores clustering around these broad ranges:
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <th className="px-4 py-3">Life Stage</th>
                <th className="px-4 py-3">Common Range</th>
                <th className="px-4 py-3">Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">High School</td>
                <td className="px-4 py-3 font-semibold text-blue-700">75 – 95</td>
                <td className="px-4 py-3">Fewer independent social, travel, and adult experiences.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">College Freshman</td>
                <td className="px-4 py-3 font-semibold text-blue-700">68 – 88</td>
                <td className="px-4 py-3">Transition into campus life and early independence.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">College Senior</td>
                <td className="px-4 py-3 font-semibold text-blue-700">45 – 72</td>
                <td className="px-4 py-3">Broader dating, social, and campus milestone history.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">Mid-20s &amp; Older</td>
                <td className="px-4 py-3 font-semibold text-blue-700">35 – 68</td>
                <td className="px-4 py-3">Reflects accumulated years of adult life experiences.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Keep Perspective: No Score Is &ldquo;Better&rdquo;</h2>
        <p>
          Despite the word &ldquo;purity&rdquo; in the title, a higher score is
          not morally superior, and a lower score is not an achievement to chase.
          The test simply catalogs common and uncommon life experiences.
        </p>
        <p>
          If you haven&apos;t calculated your current number yet, you can{" "}
          <a
            href={SITE_CONFIG.primaryTestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            try the Rice Purity Test
          </a>{" "}
          and see our{" "}
          <Link
            href="/faq/"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            frequently asked questions
          </Link>{" "}
          for more context on typical scores.
        </p>
      </ArticleLayout>
    </>
  );
}
