import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export interface RelatedLink {
  title: string;
  description: string;
  href: string;
}

interface RelatedResourcesProps {
  items: RelatedLink[];
  showTestCallout?: boolean;
}

export function RelatedResources({
  items,
  showTestCallout = false,
}: RelatedResourcesProps) {
  return (
    <section
      aria-labelledby="related-resources-heading"
      className="mt-12 border-t border-slate-200 pt-8"
    >
      <h2
        id="related-resources-heading"
        className="text-xl font-bold tracking-tight text-slate-900"
      >
        Related Resources
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-blue-300 hover:shadow-md"
          >
            <div>
              <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700">
              Read guide
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>

      {showTestCallout && (
        <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Ready to calculate your own score?
              </h3>
              <p className="mt-1 text-sm text-slate-700">
                If you want to go through the full 100-item checklist yourself,
                you can{" "}
                <a
                  href={SITE_CONFIG.primaryTestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900"
                >
                  take the Rice Purity Test
                </a>{" "}
                online in a couple of minutes.
              </p>
            </div>
            <a
              href={SITE_CONFIG.primaryTestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-800"
            >
              Online Rice Purity Test
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
