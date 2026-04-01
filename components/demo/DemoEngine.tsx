"use client";

import { useSessionStore } from "@/store/sessionStore";
import { resolveObjection, getSignalForObjection } from "@/lib/flows/salesEngine";
import { PublicPrivateSplit } from "@/components/layout/PublicPrivateSplit";
import type { ObjectionType, CoachingPrompt, SessionPhase } from "@/types/session";

const OBJECTIONS: { key: ObjectionType; label: string; sub: string }[] = [
  { key: "price", label: "Too expensive", sub: "Budget resistance" },
  { key: "busy", label: "Too busy right now", sub: "Time pressure" },
  { key: "already-have", label: "Already using something", sub: "Status quo barrier" },
  { key: "not-interested", label: "Not interested", sub: "Disengagement risk" },
  { key: "timing", label: "Bad timing", sub: "Commitment delay" },
];

const SIGNAL_COLORS = {
  green: "border-green-500/40 text-green-400",
  yellow: "border-yellow-500/40 text-yellow-400",
  red: "border-red-500/40 text-red-400",
};

const SIGNAL_DOT = {
  green: "bg-green-500",
  yellow: "bg-yellow-400",
  red: "bg-red-500",
};

function createCoachingPrompt(type: ObjectionType, phase: SessionPhase): CoachingPrompt {
  const map: Record<ObjectionType, Omit<CoachingPrompt, "id" | "timestamp" | "phase">> = {
    "not-interested": {
      signal: "red",
      audioCue: "Slow down. Acknowledge the resistance, then reset around what they're quietly losing.",
      nextMove: "Don't push harder — reframe around the cost of inaction, not the product.",
      buySignal: undefined,
    },
    price: {
      signal: "yellow",
      audioCue: "Anchor on value before defending the number.",
      nextMove: "Use the recovered-job framing, then ask a low-pressure proof question.",
      buySignal: undefined,
    },
    busy: {
      signal: "yellow",
      audioCue: "Being busy is the opening — that's when leads slip through.",
      nextMove: "Show how this works in the background without adding to their plate.",
      buySignal: "Still engaging, which means the conversation has room to move.",
    },
    "already-have": {
      signal: "yellow",
      audioCue: "Don't challenge their current system — find the gap it leaves.",
      nextMove: "Ask if it catches every inquiry within minutes, even off-hours.",
      buySignal: "They're defending the current tool, which means they care about coverage.",
    },
    timing: {
      signal: "yellow",
      audioCue: "Acknowledge the timing concern without validating the delay.",
      nextMove: "Make the first step feel low-commitment and fast to start.",
      buySignal: "Still in the conversation — timing objections are often commitment hesitation.",
    },
  };

  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    timestamp: Date.now(),
    phase,
    ...map[type],
  };
}

export default function DemoEngine() {
  const session = useSessionStore((s) => s.session);
  const startSession = useSessionStore((s) => s.startSession);
  const addObjection = useSessionStore((s) => s.addObjection);
  const addSalesStep = useSessionStore((s) => s.addSalesStep);
  const addSignal = useSessionStore((s) => s.addSignal);
  const addCoachingPrompt = useSessionStore((s) => s.addCoachingPrompt);
  const setPhase = useSessionStore((s) => s.setPhase);
  const reset = useSessionStore((s) => s.reset);

  const lastStep = useSessionStore((s) => s.session?.salesSteps.at(-1));
  const signals = useSessionStore((s) => s.session?.signals ?? []);
  const objectionCount = useSessionStore((s) => s.session?.objections.length ?? 0);

  const handleObjection = (type: ObjectionType) => {
    if (!session) return;
    const step = resolveObjection(type);
    const signal = getSignalForObjection(type);

    if (session.phase === "intake" || session.phase === "field-read") {
      setPhase("live-demo");
    }

    addObjection(type);
    addSalesStep(step);
    addSignal(signal);
    addCoachingPrompt(createCoachingPrompt(type, session.phase));
  };

  const handleGreenSignal = () => {
    if (!session) return;
    addSignal("green");
    setPhase("closing");
  };

  if (!session) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-[#1C2430] text-center">
        <div>
          <div className="text-sm font-medium text-white">No active session</div>
          <div className="mt-1 text-xs text-gray-500">Start a session to begin the demo simulation.</div>
        </div>
        <button
          onClick={() => startSession()}
          className="rounded-xl bg-[#4DA3FF] px-5 py-2.5 text-sm font-medium text-black transition hover:opacity-90"
        >
          Start Session
        </button>
      </div>
    );
  }

  return (
    <PublicPrivateSplit
      publicPane={
        <div className="space-y-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Live Demo</div>
              <h2 className="mt-1 text-xl font-semibold text-white">Conversation Simulation</h2>
              <p className="mt-1 text-sm text-gray-400">
                Trigger objections to test live sequencing and coaching behavior.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {signals.length > 0 && (
                <div className="flex items-center gap-1">
                  {signals.slice(-5).map((s, i) => (
                    <span key={i} className={`h-2 w-2 rounded-full ${SIGNAL_DOT[s]}`} />
                  ))}
                </div>
              )}
              {objectionCount > 0 && (
                <span className="rounded-full border border-[#1C2430] bg-[#0F141B] px-2 py-0.5 text-xs text-gray-500">
                  {objectionCount} objection{objectionCount !== 1 ? "s" : ""}
                </span>
              )}
            </div>
          </div>

          <div className="grid gap-3">
            {OBJECTIONS.map((item) => (
              <button
                key={item.key}
                onClick={() => handleObjection(item.key)}
                className={`rounded-2xl border bg-[#0F141B] p-4 text-left transition hover:bg-[#131920] ${
                  item.key === "not-interested"
                    ? "border-red-900/40 hover:border-red-700/50"
                    : "border-[#1C2430] hover:border-[#4DA3FF]/50"
                }`}
              >
                <div className="text-sm font-medium text-white">{item.label}</div>
                <div className="mt-0.5 text-xs text-gray-500">{item.sub}</div>
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleGreenSignal}
              className="flex-1 rounded-xl border border-green-900/40 bg-green-500/10 py-2.5 text-sm font-medium text-green-400 transition hover:bg-green-500/20"
            >
              Mark Buy Signal
            </button>
            <button
              onClick={reset}
              className="rounded-xl border border-[#1C2430] bg-[#0F141B] px-4 py-2.5 text-sm text-gray-500 transition hover:border-red-900/40 hover:text-red-400"
            >
              Reset
            </button>
          </div>
        </div>
      }
      privatePane={
        <div className="space-y-4">
          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-gray-500">Sales Guidance</div>
            <h3 className="mt-1 text-sm font-semibold text-white">
              Rebuttal → Benefit → Question → Close
            </h3>
          </div>

          {lastStep ? (
            <div className="space-y-4 text-sm">
              {(
                [
                  { key: "rebuttal", label: "Rebuttal", value: lastStep.rebuttal, color: "text-white" },
                  { key: "benefit", label: "Benefit", value: lastStep.benefit, color: "text-white" },
                  { key: "question", label: "Question", value: lastStep.question, color: "text-white" },
                  { key: "close", label: "Close", value: lastStep.close, color: "text-[#4DA3FF]" },
                ] as const
              ).map((row) => (
                <div key={row.key}>
                  <div className="mb-1 text-xs text-gray-500">{row.label}</div>
                  <div className={`leading-relaxed ${row.color}`}>{row.value}</div>
                </div>
              ))}

              {signals.at(-1) && (
                <div
                  className={`rounded-xl border px-3 py-2 text-xs ${SIGNAL_COLORS[signals.at(-1)!]}`}
                >
                  Signal: {signals.at(-1)!.toUpperCase()}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#1C2430] p-4 text-sm text-gray-600">
              Trigger an objection to generate live guidance.
            </div>
          )}
        </div>
      }
    />
  );
}
