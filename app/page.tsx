import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  History,
  ListChecks,
  ShieldCheck,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { InteractiveTestSection } from "@/components/InteractiveTestSection";
import { createPageMetadata } from "@/lib/seo";
import { buildWebPageSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Rice Purity Test Guide: History, Scoring & Score Meanings",
  description:
    "Explore the complete independent guide to the Rice Purity Test. Learn how the 100-question survey started, how scores are calculated, and what each score range means.",
  path: "/",
  type: "website",
});

const GUIDE_CARDS = [
  {
    title: "What Is the Rice Purity Test?",
    description:
      "Understand the purpose, format, and cultural role of the famous 100-question self-assessment.",
    href: "/what-is-rice-purity-test/",
    icon: BookOpen,
  },
  {
    title: "Rice Purity Test History",
    description:
      "Trace how a 1924 Rice University student newspaper tradition evolved into an internet phenomenon.",
    href: "/rice-purity-test-history/",
    icon: History,
  },
  {
    title: "How Scoring Works",
    description:
      "Learn the exact 100-minus-checked formula and try our interactive score lookup tool.",
    href: "/rice-purity-score/",
    icon: BarChart3,
  },
  {
    title: "Score Meaning & Tiers",
    description:
      "See what scores from 0 to 100 generally reflect across different life stages and social circles.",
    href: "/rice-purity-score-meaning/",
    icon: CheckCircle2,
  },
  {
    title: "Question Categories",
    description:
      "Review how the 100 prompts progress from everyday innocence to bolder adult experiences.",
    href: "/rice-purity-test-questions/",
    icon: ListChecks,
  },
  {
    title: "Frequently Asked Questions",
    description:
      "Clear answers on anonymity, average scores, retaking the test, and common misconceptions.",
    href: "/faq/",
    icon: HelpCircle,
  },
];

export default function HomePage() {
  const webPageSchema = buildWebPageSchema({
    title: "Rice Purity Test Guide: History, Scoring & Score Meanings",
    description:
      "Explore the complete independent guide to the Rice Purity Test, including its origins, 100-question structure, scoring math, and score interpretations.",
    path: "/",
  });

  return (
    <>
      <JsonLd data={webPageSchema} />

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Independent Educational Resource
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              The Complete Guide to the Rice Purity Test
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 sm:text-xl">
              Learn how a century-old Rice University campus tradition became one
              of the internet&apos;s best-known 100-question self-assessments—how
              scoring works, what different score tiers mean, and why context
              matters.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/what-is-rice-purity-test/"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-800"
              >
                Start Reading the Guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.primaryTestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
              >
                Take the Rice Purity Test
                <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts Strip */}
      <section
        aria-label="Key facts about the Rice Purity Test"
        className="border-b border-slate-200 bg-slate-50"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <p className="text-2xl font-extrabold text-slate-900">1924</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Originated at Rice University
            </p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-slate-900">100</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Yes-or-no checklist items
            </p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-slate-900">0 – 100</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Score scale (100 = highest purity)
            </p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-slate-900">2 min</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Typical completion time
            </p>
          </div>
        </div>
      </section>

      {/* Guide Directory Grid */}
      <section
        aria-labelledby="explore-guides-heading"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl">
          <h2
            id="explore-guides-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Explore Every Aspect of the Test
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Whether you are seeing a friend&apos;s score for the first time or
            researching its history, these focused guides cover every detail.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-700">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                  Read article
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Interactive Quick Test Preview */}
      <section
        aria-labelledby="quick-test-heading"
        className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8"
      >
        <h2
          id="quick-test-heading"
          className="mb-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
        >
          Quick Rice Purity Self-Check
        </h2>
        <InteractiveTestSection />
      </section>

      {/* Score Tiers at a Glance Table (Featured Snippet Friendly) */}
      <section
        aria-labelledby="score-table-heading"
        className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h2
            id="score-table-heading"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            Rice Purity Score Ranges at a Glance
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Every Rice Purity Test score falls between 0 and 100 using the
            formula <code className="font-semibold text-slate-800">100 &minus; checked items</code>.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  <th className="px-4 py-3">Score Range</th>
                  <th className="px-4 py-3">General Tier</th>
                  <th className="px-4 py-3">What It Typically Reflects</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">95 – 100</td>
                  <td className="px-4 py-3">Very High Purity</td>
                  <td className="px-4 py-3">0–5 items checked; common among younger students or cautious routines.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">80 – 94</td>
                  <td className="px-4 py-3">High / Mild Experience</td>
                  <td className="px-4 py-3">Early dating milestones and minor everyday rule-bending.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">55 – 79</td>
                  <td className="px-4 py-3">Average Young Adult</td>
                  <td className="px-4 py-3">Typical college range mixing social life, dating, and experimentation.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">30 – 54</td>
                  <td className="px-4 py-3">Adventurous</td>
                  <td className="px-4 py-3">More than half of the 100 items checked; active nightlife or bold choices.</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">0 – 29</td>
                  <td className="px-4 py-3">Rare / Extreme</td>
                  <td className="px-4 py-3">Includes most high-risk, legal, and uncommon prompts near the end.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Editorial Context + Natural Backlink */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Why People Still Talk About the Rice Purity Test
          </h2>
          <div className="mt-4 grid gap-6 text-base leading-relaxed text-slate-600 md:grid-cols-2">
            <p>
              Unlike formal personality inventories, the Rice Purity Test was
              never designed as a clinical or psychological tool. It started as a
              lighthearted campus icebreaker that gave incoming college students
              a shared way to compare life experiences without taking themselves
              too seriously.
            </p>
            <p>
              Today, millions of people revisit the checklist as a milestone
              snapshot—often comparing scores from high school graduation to
              their college years. When you are ready to go through the 100
              prompts yourself, you can{" "}
              <a
                href={SITE_CONFIG.primaryTestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
              >
                try the Rice Purity Test
              </a>{" "}
              directly and then return here to interpret your score range.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
