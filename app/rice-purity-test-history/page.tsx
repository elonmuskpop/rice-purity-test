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

const PAGE_PATH = "/rice-purity-test-history/";
const PAGE_TITLE = "History of the Rice Purity Test (1924 to Today)";
const PAGE_DESC =
  "Trace the origins of the Rice Purity Test from the 1924 Rice Thresher student newspaper at Rice University to its viral digital versions today.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "article",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Rice Purity Test History", path: PAGE_PATH },
];

export default function RicePurityHistoryPage() {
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
        subtitle="How a student newspaper tradition at Rice University in Houston, Texas grew into one of the longest-running college surveys on the web."
        breadcrumbs={BREADCRUMBS}
        readTime="5 min read"
        lastUpdated={SITE_CONFIG.lastUpdated}
        related={[
          {
            title: "What Is the Rice Purity Test?",
            description:
              "New to the survey? Start with our overview of how the 100-item checklist works.",
            href: "/what-is-rice-purity-test/",
          },
          {
            title: "Rice Purity Test Questions",
            description:
              "Explore how the 100 questions are structured from mild to extreme.",
            href: "/rice-purity-test-questions/",
          },
        ]}
      >
        <p>
          Long before social media quizzes existed, college campuses had their
          own ways of helping new students bond. The{" "}
          <strong>Rice Purity Test</strong> began at{" "}
          <strong>Rice University</strong> in Houston, Texas, and has been
          reimagined by generations of students for more than a century.
        </p>

        <h2>1924: The First Campus Purity Surveys</h2>
        <p>
          The earliest documented ancestor of the test appeared in{" "}
          <em>The Rice Thresher</em>, Rice University&apos;s student-run
          newspaper, in 1924. Back then, campus life and social norms were
          dramatically different. Early &ldquo;purity&rdquo; checklists were
          often printed during orientation week (O-Week) as a tongue-in-cheek
          way for incoming freshmen to compare how sheltered—or worldly—they were
          when arriving on campus.
        </p>

        <h2>1960s–1980s: Print Handouts and Dorm Traditions</h2>
        <p>
          Over the decades, students periodically rewrote the questions to match
          changing campus culture. In the mid-to-late 20th century, printed
          sheets circulated in residential colleges and dormitories. Versions
          varied widely in length—some had 50 questions, others 100 or more—and
          sometimes featured separate tracks or campus-specific inside jokes.
        </p>

        <h2>The 1990s–2000s: Moving Online</h2>
        <p>
          As university students gained early access to the World Wide Web in
          the 1990s, the 100-question format standardized into the version most
          people recognize today. Simple HTML pages hosted on university servers
          and personal web spaces made it effortless to check boxes and compute a
          score instantly.
        </p>

        <h2>2010s–Present: Viral Social Media Resurgence</h2>
        <p>
          In the 2010s and 2020s, platforms like Tumblr, Twitter, YouTube, and
          TikTok introduced the Rice Purity Test to millions of people outside
          college campuses. Group challenges—where friends reveal their scores
          at the same time or compare freshman-year vs. senior-year
          results—keep the tradition alive.
        </p>

        <h2>Century-Long Timeline (1924 – Present)</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <th className="px-4 py-3">Era</th>
                <th className="px-4 py-3">Milestone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">1924</td>
                <td className="px-4 py-3">Earliest campus purity questionnaire published in <em>The Rice Thresher</em>.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">1960s–1980s</td>
                <td className="px-4 py-3">Printed O-Week handouts revised by residential college students.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">1990s–2000s</td>
                <td className="px-4 py-3">Standardized 100-question HTML versions spread across early university websites.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">2010s–Today</td>
                <td className="px-4 py-3">Became a global social media benchmark across TikTok, YouTube, and college forums.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If you want to experience the standardized 100-item format that grew
          out of this history, you can visit an{" "}
          <a
            href={SITE_CONFIG.primaryTestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            online Rice Purity Test
          </a>{" "}
          and see how your own score compares. Next, read{" "}
          <Link
            href="/rice-purity-score/"
            className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
          >
            how Rice Purity scoring works
          </Link>
          .
        </p>
      </ArticleLayout>
    </>
  );
}
