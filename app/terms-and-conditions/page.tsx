import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/terms-and-conditions/";
const PAGE_TITLE = "Terms and Conditions";
const PAGE_DESC =
  "Terms and conditions governing the use of Rice Purity Guide informational content and resources.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "website",
  noIndex: true,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Terms & Conditions", path: PAGE_PATH },
];

export default function TermsPage() {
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
          <p className="mt-2 text-sm text-slate-500">
            Last Updated: {SITE_CONFIG.lastUpdated}
          </p>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
            <h2 className="text-xl font-bold text-slate-900">
              1. Informational Purpose Only
            </h2>
            <p>
              All articles, score explanations, and tools on {SITE_CONFIG.name}{" "}
              are provided strictly for general informational and educational
              purposes. Nothing on this site constitutes psychological,
              medical, or legal advice.
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              2. No Affiliation
            </h2>
            <p>
              {SITE_CONFIG.name} is an independent resource and is not
              affiliated with Rice University.
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              3. Intellectual Property
            </h2>
            <p>
              Original editorial text, layout, and code on this website may not
              be republished in bulk without permission. Short excerpts with
              proper attribution are welcome.
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              4. External Websites
            </h2>
            <p>
              Links to third-party sites are provided for convenience and
              editorial reference. We do not control or guarantee the
              availability or content of external websites.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
