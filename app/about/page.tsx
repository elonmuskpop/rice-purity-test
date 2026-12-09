import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/about/";
const PAGE_TITLE = "About Rice Purity Guide";
const PAGE_DESC =
  "Learn about Rice Purity Guide, our editorial mission, accuracy standards, and commitment to providing clear, privacy-respecting informational resources.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "website",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: PAGE_PATH },
];

export default function AboutPage() {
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
        ]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={BREADCRUMBS} />

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {PAGE_TITLE}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">
            An independent informational reference dedicated to explaining the
            history, mechanics, and cultural context of the Rice Purity Test.
          </p>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
            <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
            <p>
              {SITE_CONFIG.name} was created to give readers a clean, fast, and
              accurate place to learn about the Rice Purity Test without
              clickbait, intrusive pop-ups, or misleading claims. Whether you
              heard about the test from friends or are researching college
              folklore, our goal is to answer your questions clearly.
            </p>

            <h2 className="text-2xl font-bold text-slate-900">
              Editorial Standards
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Accuracy first:</strong> We distinguish clearly between
                historical campus traditions and modern internet adaptations.
              </li>
              <li>
                <strong>No judgment:</strong> Scores are treated neutrally as
                conversational snapshots rather than moral grades.
              </li>
              <li>
                <strong>Privacy-respecting:</strong> We do not require sign-ins,
                collect personal profiles, or run invasive third-party trackers.
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900">
              Independent Status
            </h2>
            <p>
              This website is an independent publication and is not affiliated
              with, endorsed by, or sponsored by Rice University or{" "}
              <em>The Rice Thresher</em>.
            </p>

            <div className="pt-2">
              <Link
                href="/contact/"
                className="inline-flex items-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Contact Our Editorial Team
              </Link>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
