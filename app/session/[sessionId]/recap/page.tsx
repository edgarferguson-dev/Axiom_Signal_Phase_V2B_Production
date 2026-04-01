"use client";

import { useSessionStore } from "@/store/sessionStore";

const BREAKDOWN_KEYS = [
  { key: "discovery", label: "Discovery" },
  { key: "positioning", label: "Positioning" },
  { key: "objectionHandling", label: "Objection Handling" },
  { key: "closing", label: "Closing" },
] as const;

function ScoreBar({ value }: { value: number }) {
  const color =
    value >= 80 ? "bg-green-500" : value >= 65 ? "bg-[#4DA3FF]" : "bg-yellow-400";
  return (
    <div className="flex items-center gap-3">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1C2430]">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="w-8 text-right text-sm font-medium text-white">{value}</span>
    </div>
  );
}

export default function RecapPage() {
  const score = useSessionStore((s) => s.session?.score);
  const disposition = useSessionStore((s) => s.disposition);
  const signals = useSessionStore((s) => s.session?.signals ?? []);
  const reset = useSessionStore((s) => s.reset);

  const greenCount = signals.filter((s) => s === "green").length;
  const yellowCount = signals.filter((s) => s === "yellow").length;
  const redCount = signals.filter((s) => s === "red").length;

  if (!score) {
    return (
      <div className="p-6 text-sm text-gray-500">No score available. Finalize the disposition first.</div>
    );
  }

  const overallColor =
    score.overall >= 82 ? "text-green-400" : score.overall >= 68 ? "text-[#4DA3FF]" : "text-yellow-400";

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Performance Recap</div>
        <h1 className="mt-1 text-2xl font-semibold text-white">Rep Scorecard</h1>
      </div>

      <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="flex items-end gap-4 border-b border-[#1C2430] pb-5">
          <div className={`text-6xl font-bold leading-none ${overallColor}`}>{score.overall}</div>
          <div className="mb-1 text-sm text-gray-500">/ 100 Overall</div>
        </div>

        <div className="mt-5 space-y-4">
          {BREAKDOWN_KEYS.map(({ key, label }) => (
            <div key={key}>
              <div className="mb-1.5 text-xs text-gray-500">{label}</div>
              <ScoreBar value={score.breakdown[key]} />
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-[#1C2430] pt-5">
          <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Summary</div>
          <div className="mt-2 text-sm leading-relaxed text-gray-300">{score.summary}</div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Strengths</div>
            <ul className="mt-2 space-y-2">
              {score.strengths.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Improvements</div>
            <ul className="mt-2 space-y-2">
              {score.improvements.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {signals.length > 0 && (
        <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-5">
          <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Signal Summary</div>
          <div className="mt-3 flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              <span className="text-gray-300">{greenCount} green</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="text-gray-300">{yellowCount} yellow</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              <span className="text-gray-300">{redCount} red</span>
            </div>
          </div>
          {disposition && (
            <div className="mt-3 text-xs text-gray-500">
              Disposition: <span className="text-gray-400">{disposition.outcome}</span>
              {" · "}
              Next: <span className="text-[#4DA3FF]">{disposition.nextAction}</span>
            </div>
          )}
        </section>
      )}

      <button
        onClick={reset}
        className="rounded-xl border border-[#1C2430] bg-[#0F141B] px-5 py-3 text-sm text-gray-400 transition hover:border-[#4DA3FF]/40 hover:text-white"
      >
        Start New Session
      </button>
    </div>
  );
}
