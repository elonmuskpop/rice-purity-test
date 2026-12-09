import Link from "next/link";
import { BookOpen } from "lucide-react";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_GUIDE_LINKS,
  SITE_CONFIG,
} from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-slate-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base font-bold tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              An independent informational resource explaining the origins,
              100-question format, scoring math, and cultural context of the
              Rice Purity Test.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Not affiliated with Rice University. Published strictly for
              educational and informational purposes.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Guides &amp; Topics
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_GUIDE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Site Information
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Last updated: {SITE_CONFIG.lastUpdated}</p>
        </div>
      </div>
    </footer>
  );
}
