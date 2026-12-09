import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/privacy-policy/";
const PAGE_TITLE = "Privacy Policy";
const PAGE_DESC =
  "Privacy policy for Rice Purity Guide explaining our zero-tracking, no-personal-data-collection approach.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "website",
  noIndex: true,
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: PAGE_PATH },
];

export default function PrivacyPolicyPage() {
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
            Effective Date: {SITE_CONFIG.lastUpdated}
          </p>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700">
            <h2 className="text-xl font-bold text-slate-900">
              1. Information We Do Not Collect
            </h2>
            <p>
              {SITE_CONFIG.name} is an informational static website. We do not
              require user accounts, logins, or personal profiles, and we do not
              sell, rent, or trade personal information.
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              2. Interactive Tools &amp; Contact Form
            </h2>
            <p>
              Interactive features on this site—such as the score lookup slider
              and contact form validation—run locally in your web browser. Data
              entered into those tools is not stored in a database on our
              servers.
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              3. Server Logs &amp; Hosting
            </h2>
            <p>
              Like standard websites, our hosting provider (such as Vercel or
              Cloudflare Pages) may process basic technical request metadata
              (e.g., IP address, browser type, requested URL) to deliver pages
              securely and protect against abuse.
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              4. External Links
            </h2>
            <p>
              Our articles contain links to external websites for reference. We
              are not responsible for the privacy practices or content of
              external sites.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
