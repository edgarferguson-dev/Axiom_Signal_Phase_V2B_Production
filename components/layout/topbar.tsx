"use client";

import { Logo } from "@/components/brand/Logo";
import { useSessionStore } from "@/store/sessionStore";

const PHASE_LABELS: Record<string, string> = {
  intake: "Intake",
  "field-read": "Field Read",
  "live-demo": "Live Demo",
  closing: "Closing",
  disposition: "Disposition",
  recap: "Recap",
};

const SIGNAL_COLORS = {
  green: "bg-green-500",
  yellow: "bg-yellow-400",
  red: "bg-red-500",
};

export function Topbar() {
  const session = useSessionStore((s) => s.session);
  const signalTrend = useSessionStore((s) => s.signalTrend);
  const reset = useSessionStore((s) => s.reset);

  const phase = session?.phase;

  return (
    <header className="border-b border-[#1C2430] bg-[#07090D]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Logo size={28} />
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide text-white">
              Axiom Signal
            </div>
            <div className="text-xs text-gray-500">Intelligence Before Action</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {signalTrend.length > 0 && (
            <div className="flex items-center gap-1" title="Signal trend">
              {signalTrend.map((s, i) => (
                <span
                  key={i}
                  className={`h-2 w-2 rounded-full ${SIGNAL_COLORS[s]}`}
                />
              ))}
            </div>
          )}

          {phase && (
            <div className="rounded-full border border-[#1C2430] bg-[#0F141B] px-3 py-1 text-xs text-gray-300">
              {PHASE_LABELS[phase] ?? phase}
            </div>
          )}

          {session && (
            <button
              onClick={reset}
              className="rounded-full border border-[#1C2430] bg-[#0F141B] px-3 py-1 text-xs text-gray-500 transition hover:border-red-800 hover:text-red-400"
            >
              Reset
            </button>
          )}

          {!session && (
            <div className="rounded-full border border-[#1C2430] bg-[#0F141B] px-3 py-1 text-xs text-gray-500">
              Phase V2B
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
