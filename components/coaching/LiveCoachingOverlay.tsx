"use client";

import { useState } from "react";
import { useSessionStore } from "@/store/sessionStore";
import type { CoachingPrompt } from "@/types/session";

// ─── Next best move — signal-aware escalation on top of authored nextMove ─────

function deriveNextBestMove(prompt: CoachingPrompt): string {
  if (prompt.signal === "red") {
    return `${prompt.nextMove} Reset the frame before moving forward.`;
  }
  if (prompt.signal === "green") {
    return "Positive signal. Attempt the close or ask a direct commitment question now.";
  }
  return prompt.nextMove;
}

// ─── Signal config ────────────────────────────────────────────────────────────

const SIGNAL_CONFIG = {
  green: {
    dot: "bg-green-500",
    border: "border-green-500/20",
    badge: "bg-green-500/15 text-green-400",
    label: "BUY SIGNAL",
  },
  yellow: {
    dot: "bg-yellow-400",
    border: "border-yellow-500/20",
    badge: "bg-yellow-500/15 text-yellow-400",
    label: "NEUTRAL",
  },
  red: {
    dot: "bg-red-500",
    border: "border-red-500/20",
    badge: "bg-red-500/15 text-red-400",
    label: "RESISTANCE",
  },
} as const;

// ─── Component ────────────────────────────────────────────────────────────────

export function LiveCoachingOverlay() {
  const latest = useSessionStore((s) => s.session?.coachingPrompts.at(-1));
  const promptCount = useSessionStore((s) => s.session?.coachingPrompts.length ?? 0);
  const [dismissedId, setDismissedId] = useState<string | undefined>(undefined);

  // Auto-show when a new prompt arrives
  const isDismissed = latest?.id === dismissedId;

  if (!latest || isDismissed) return null;

  const cfg = SIGNAL_CONFIG[latest.signal];
  const nextBestMove = deriveNextBestMove(latest);

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[300px]">
      <div
        className={`rounded-2xl border bg-[#0F141B]/98 p-4 shadow-2xl backdrop-blur-xl ${cfg.border}`}
      >
        {/* Header */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${cfg.dot}`} />
            <span className="text-xs font-medium text-gray-400">Live Coaching</span>
            {promptCount > 1 && (
              <span className="rounded-full bg-[#1A2030] px-1.5 py-0.5 text-[10px] text-gray-600">
                {promptCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide ${cfg.badge}`}
            >
              {cfg.label}
            </span>
            <button
              onClick={() => setDismissedId(latest.id)}
              className="text-gray-700 transition hover:text-gray-400"
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Primary cue */}
        <div className="mb-2.5 text-sm font-medium leading-snug text-white">
          {latest.audioCue}
        </div>

        {/* Next best move */}
        <div className="rounded-xl border border-[#1C2430] bg-[#0A0E14] px-3 py-2.5">
          <div className="mb-1 text-[10px] font-medium uppercase tracking-wide text-gray-600">
            Next Move
          </div>
          <div className="text-xs leading-relaxed text-gray-300">{nextBestMove}</div>
        </div>

        {/* Buy signal — only when present and signal is not red */}
        {latest.buySignal && latest.signal !== "red" && (
          <div className="mt-2.5 rounded-xl border border-green-500/20 bg-green-500/10 px-3 py-2 text-xs leading-relaxed text-green-400">
            {latest.buySignal}
          </div>
        )}
      </div>
    </div>
  );
}
