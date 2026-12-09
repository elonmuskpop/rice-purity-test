import { Mail, Shield } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_PATH = "/contact/";
const PAGE_TITLE = "Contact Us";
const PAGE_DESC =
  "Get in touch with Rice Purity Guide for editorial feedback, historical corrections, or accessibility inquiries.";

export const metadata = createPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: PAGE_PATH,
  type: "website",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Contact Us", path: PAGE_PATH },
];

export default function ContactPage() {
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

        <div className="grid gap-8 md:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 md:col-span-7">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              {PAGE_TITLE}
            </h1>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              Have a suggestion, correction, or question about our guides? Use
              the form below to compose and validate your message.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-5 md:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Mail className="h-5 w-5 text-blue-700" aria-hidden="true" />
                <h2 className="text-base font-bold">Direct Email</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                For editorial inquiries or historical source references, you can
                reach us directly at:
              </p>
              <p className="mt-2 font-mono text-sm font-semibold text-blue-700">
                {SITE_CONFIG.contactEmail}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5 text-slate-900">
                <Shield className="h-5 w-5 text-blue-700" aria-hidden="true" />
                <h2 className="text-base font-bold">Privacy Note</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                This site operates as a static informational resource without a
                user database. Form validation runs locally in your browser.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
