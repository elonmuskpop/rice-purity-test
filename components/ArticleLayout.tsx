import type { ReactNode } from "react";
import { Calendar, Clock } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { RelatedResources, type RelatedLink } from "./RelatedResources";
import type { BreadcrumbItem } from "@/lib/schema";

interface ArticleLayoutProps {
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  readTime: string;
  lastUpdated: string;
  related: RelatedLink[];
  showTestCallout?: boolean;
  children: ReactNode;
}

export function ArticleLayout({
  title,
  subtitle,
  breadcrumbs,
  readTime,
  lastUpdated,
  related,
  showTestCallout = false,
  children,
}: ArticleLayoutProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={breadcrumbs} />

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <header className="border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">
            {subtitle}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar
                className="h-3.5 w-3.5 text-slate-400"
                aria-hidden="true"
              />
              Updated {lastUpdated}
            </span>
          </div>
        </header>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-700 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-slate-900 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6">
          {children}
        </div>

        <RelatedResources items={related} showTestCallout={showTestCallout} />
      </article>
    </div>
  );
}
