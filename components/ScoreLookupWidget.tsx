"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

interface ScoreTier {
  range: string;
  label: string;
  summary: string;
  badgeColor: string;
}

function getTierForScore(score: number): ScoreTier {
  if (score >= 95) {
    return {
      range: "95 – 100",
      label: "Ultra-Cautious / Very High Purity",
      summary:
        "Almost none of the 100 items apply. Common among younger students, people with conservative lifestyles, or those who prefer quiet routines.",
      badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
    };
  }
  if (score >= 80) {
    return {
      range: "80 – 94",
      label: "High Purity / Mild Experience",
      summary:
        "Reflects a few everyday milestones—such as dating, minor rule-bending, or mild social experiences—while avoiding riskier territory.",
      badgeColor: "bg-sky-50 text-sky-800 border-sky-200",
    };
  }
  if (score >= 55) {
    return {
      range: "55 – 79",
      label: "Average / Typical Young Adult Range",
      summary:
        "Where many college students and young adults land. Indicates a balanced mix of social life, relationships, and normal experimentation.",
      badgeColor: "bg-blue-50 text-blue-800 border-blue-200",
    };
  }
  if (score >= 30) {
    return {
      range: "30 – 54",
      label: "Adventurous / Broad Life Experience",
      summary:
        "More than half the checklist applies. Typically reflects an active social history, extensive dating, or bold personal choices.",
      badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    };
  }
  return {
    range: "0 – 29",
    label: "Extreme / Rare Low Score",
    summary:
      "Nearly all items on the questionnaire have been checked, including the rarest or highest-risk prompts toward the bottom of the list.",
    badgeColor: "bg-rose-50 text-rose-800 border-rose-200",
  };
}

export function ScoreLookupWidget() {
  const [checkedCount, setCheckedCount] = useState<number>(22);
  const score = Math.max(0, Math.min(100, 100 - checkedCount));
  const tier = getTierForScore(score);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
      <div className="flex items-center gap-2 text-slate-900">
        <Calculator className="h-5 w-5 text-blue-700" aria-hidden="true" />
        <h3 className="m-0 text-base font-bold">
          Interactive Score &amp; Tier Lookup
        </h3>
      </div>
      <p className="mt-1.5 text-sm text-slate-600">
        Adjust the slider to match how many boxes you checked out of 100 to see
        the resulting score and its general tier.
      </p>

      <div className="mt-5">
        <div className="flex items-center justify-between text-sm font-medium text-slate-700">
          <label htmlFor="checked-slider">
            Items checked: <strong className="text-slate-900">{checkedCount}</strong>
          </label>
          <span>
            Purity Score:{" "}
            <strong className="text-xl font-extrabold text-blue-700">
              {score}
            </strong>
          </span>
        </div>
        <input
          id="checked-slider"
          type="range"
          min={0}
          max={100}
          value={checkedCount}
          onChange={(e) => setCheckedCount(Number(e.target.value))}
          className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700"
        />
        <div className="mt-1 flex justify-between text-xs text-slate-400">
          <span>0 checked (Score 100)</span>
          <span>50 checked (Score 50)</span>
          <span>100 checked (Score 0)</span>
        </div>
      </div>

      <div className={`mt-5 rounded-lg border p-4 ${tier.badgeColor}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold">{tier.label}</span>
          <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-xs font-semibold">
            Range: {tier.range}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed">{tier.summary}</p>
      </div>
    </div>
  );
}
