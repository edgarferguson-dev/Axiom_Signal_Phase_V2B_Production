"use client";

import { useMemo } from "react";
import { useSessionStore } from "@/store/sessionStore";
import { runDisposition } from "@/lib/flows/dispositionEngine";
import { calculateScore } from "@/lib/flows/scoringEngine";

const OUTCOME_STYLES: Record<string, { badge: string; label: string }> = {
  closed: { badge: "bg-green-500/20 text-green-400 border border-green-500/20", label: "Closed" },
  "follow-up": { badge: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/20", label: "Follow-Up" },
  "not-interested": { badge: "bg-red-500/20 text-red-400 border border-red-500/20", label: "Not Interested" },
  "not-fit": { badge: "bg-red-500/20 text-red-400 border border-red-500/20", label: "Not a Fit" },
  "no-decision": { badge: "bg-gray-500/20 text-gray-400 border border-gray-500/20", label: "No Decision" },
};

const TREND_LABELS: Record<string, string> = {
  improving: "Improving",
  declining: "Declining",
  mixed: "Mixed",
  neutral: "Neutral",
};

const TREND_COLORS: Record<string, string> = {
  improving: "text-green-400",
  declining: "text-red-400",
  mixed: "text-yellow-400",
  neutral: "text-gray-400",
};

const SIGNAL_DOT: Record<string, string> = {
  green: "bg-green-500",
  yellow: "bg-yellow-400",
  red: "bg-red-500",
};

export default function DispositionPage() {
  const session = useSessionStore((s) => s.session);
  const setScore = useSessionStore((s) => s.setScore);
  const setDisposition = useSessionStore((s) => s.setDisposition);
  const setPhase = useSessionStore((s) => s.setPhase);

  const result = useMemo(() => (session ? runDisposition(session) : null), [session]);
  const score = useMemo(() => (session ? calculateScore(session) : null), [session]);

  if (!session || !result || !score) {
    return (
      <div className="p-6 text-sm text-gray-500">No active session found.</div>
    );
  }

  const outcomeStyle = OUTCOME_STYLES[result.outcome] ?? OUTCOME_STYLES["no-decision"];
  const signals = session.signals;

  const handleFinalize = () => {
    setScore(score);
    setDisposition(result);
    setPhase("recap");
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Disposition</div>
        <h1 className="mt-1 text-2xl font-semibold text-white">Session Outcome</h1>
      </div>

      <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Outcome</div>
            <div className="mt-2 flex items-center gap-2">
              <span className={`rounded-full px-2.5 py-1 text-sm font-medium ${outcomeStyle.badge}`}>
                {outcomeStyle.label}
              </span>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Confidence</div>
            <div className="mt-2 flex items-center gap-3">
              <span className="text-2xl font-semibold text-white">{result.confidence}%</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1C2430]">
                <div
                  className="h-full rounded-full bg-[#4DA3FF]"
                  style={{ width: `${result.confidence}%` }}
                />
              </div>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Signal Trend</div>
            <div className={`mt-2 flex items-center gap-2 text-sm font-medium ${TREND_COLORS[result.signalTrend]}`}>
              {TREND_LABELS[result.signalTrend]}
              {signals.length > 0 && (
                <div className="flex items-center gap-1">
                  {signals.slice(-5).map((s, i) => (
                    <span key={i} className={`h-2 w-2 rounded-full ${SIGNAL_DOT[s]}`} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Objection Coverage</div>
            <div className="mt-2 flex items-center gap-3">
              <span className="text-sm font-medium text-white">{result.coverageScore}%</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1C2430]">
                <div
                  className={`h-full rounded-full ${result.coverageScore >= 75 ? "bg-green-500" : result.coverageScore >= 50 ? "bg-yellow-400" : "bg-red-500"}`}
                  style={{ width: `${result.coverageScore}%` }}
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Summary</div>
            <div className="mt-2 text-sm leading-relaxed text-gray-300">{result.summary}</div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Hidden Objection</div>
            <div className="mt-2 text-sm leading-relaxed text-gray-400">{result.hiddenObjection}</div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Next Action</div>
            <div className="mt-2 text-sm font-medium text-[#4DA3FF]">{result.nextAction}</div>
          </div>
        </div>
      </section>

      {result.repMistake && (
        <section className="rounded-2xl border border-red-900/40 bg-red-500/5 p-5">
          <div className="text-xs uppercase tracking-[0.16em] text-red-500">Rep Mistake Detected</div>
          <div className="mt-2 text-sm leading-relaxed text-red-300">{result.repMistake}</div>
        </section>
      )}

      <button
        onClick={handleFinalize}
        className="rounded-xl bg-[#4DA3FF] px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
      >
        Finalize and Generate Performance Score
      </button>
    </div>
  );
}
