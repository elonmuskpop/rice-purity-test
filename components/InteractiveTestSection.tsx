"use client";

import { useState } from "react";
import { CheckSquare, ExternalLink, RotateCcw, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface SampleItem {
  id: string;
  tier: "Mild" | "Social" | "Intimacy & Bold" | "Rare";
  label: string;
}

const SAMPLE_ITEMS: SampleItem[] = [
  { id: "q1", tier: "Mild", label: "Held hands romantically" },
  { id: "q2", tier: "Mild", label: "Been on a date" },
  { id: "q3", tier: "Mild", label: "Kissed someone" },
  { id: "q4", tier: "Mild", label: "Stayed up past 3:00 AM" },
  { id: "q5", tier: "Mild", label: "Been in a committed relationship" },
  { id: "q6", tier: "Social", label: "Snuck out of your house" },
  { id: "q7", tier: "Social", label: "Skipped a class or school day" },
  { id: "q8", tier: "Social", label: "Played a drinking game" },
  { id: "q9", tier: "Social", label: "Cheated on a test or assignment" },
  { id: "q10", tier: "Social", label: "Lied to your parents about where you were" },
  { id: "q11", tier: "Intimacy & Bold", label: "Skinny-dipped" },
  { id: "q12", tier: "Intimacy & Bold", label: "Had a romantic relationship end badly" },
  { id: "q13", tier: "Intimacy & Bold", label: "Used a fake ID" },
  { id: "q14", tier: "Intimacy & Bold", label: "Gotten a tattoo or body piercing" },
  { id: "q15", tier: "Intimacy & Bold", label: "Pulled an all-nighter before an exam" },
  { id: "q16", tier: "Rare", label: "Been questioned or detained by police" },
  { id: "q17", tier: "Rare", label: "Traveled out of the country solo" },
  { id: "q18", tier: "Rare", label: "Appeared in a news story or viral video" },
  { id: "q19", tier: "Rare", label: "Spent a night in the ER after a dare or party" },
  { id: "q20", tier: "Rare", label: "Paid a fine for a non-traffic violation" },
];

function getEstimatedBracket(score: number): {
  label: string;
  note: string;
} {
  if (score >= 95) {
    return {
      label: "95 – 100 (Very High Purity)",
      note: "Almost none of the sample milestones apply.",
    };
  }
  if (score >= 80) {
    return {
      label: "80 – 94 (High Purity / Mild Experience)",
      note: "Reflects common early dating and everyday social milestones.",
    };
  }
  if (score >= 55) {
    return {
      label: "55 – 79 (Typical Young Adult Range)",
      note: "Balanced mix of social, romantic, and mild rule-bending items.",
    };
  }
  return {
    label: "Below 55 (Adventurous / Broad Experience)",
    note: "Many social, bold, and rarer milestones apply.",
  };
}

export function InteractiveTestSection() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const checkedCount = Object.values(checked).filter(Boolean).length;
  // Scale the 20-item preview proportionally onto the 0-100 Rice Purity scale
  const estimatedScore = Math.max(0, 100 - checkedCount * 5);
  const bracket = getEstimatedBracket(estimatedScore);

  function toggleItem(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function resetAll() {
    setChecked({});
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive 20-Item Preview
          </span>
          <h3 className="mt-2 text-xl font-bold text-slate-900">
            Try a Quick Rice Purity Self-Check
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Check the items that apply to you to see how the 100-point scale
            moves across all four tiers. Nothing is saved or sent to any server.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">
              Estimated Score
            </p>
            <p className="text-3xl font-extrabold text-blue-700">
              {estimatedScore}
              <span className="text-sm font-medium text-slate-500"> / 100</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {SAMPLE_ITEMS.map((item, idx) => {
          const isChecked = Boolean(checked[item.id]);
          return (
            <label
              key={item.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors ${
                isChecked
                  ? "border-blue-300 bg-blue-50/60 text-slate-900"
                  : "border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggleItem(item.id)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 accent-blue-700"
              />
              <span className="flex-1">
                <span className="mr-1.5 font-semibold text-slate-400">
                  {idx + 1}.
                </span>
                {item.label}
                <span className="ml-2 inline-block rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-600">
                  {item.tier}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold text-slate-900">
            <CheckSquare
              className="mr-1.5 inline h-4 w-4 text-blue-700"
              aria-hidden="true"
            />
            {bracket.label}
          </p>
          <p className="mt-0.5 text-xs text-slate-600">{bracket.note}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
          <a
            href={SITE_CONFIG.primaryTestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-800"
          >
            Take Full 100-Question Test
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
