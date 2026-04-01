"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSessionStore } from "@/store/sessionStore";
import { generateStrategy } from "@/lib/flows/intelEngine";
import type { Constraint } from "@/types/session";

const TONE_LABELS: Record<string, { label: string; color: string; desc: string }> = {
  assertive: {
    label: "Assertive",
    color: "text-[#4DA3FF] border-[#4DA3FF]/30 bg-[#4DA3FF]/10",
    desc: "Lead with confidence. Don't wait for permission.",
  },
  consultative: {
    label: "Consultative",
    color: "text-purple-400 border-purple-500/30 bg-purple-500/10",
    desc: "Ask before you tell. Diagnose before you pitch.",
  },
  soft: {
    label: "Warm",
    color: "text-green-400 border-green-500/30 bg-green-500/10",
    desc: "Build trust first. Earn the right to pitch.",
  },
};

const CONSTRAINT_LABELS: Record<Constraint, string> = {
  gatekeeper: "Gatekeeper",
  "busy-floor": "Busy Floor",
  "no-decision-maker": "No DM Present",
  "price-sensitive": "Price Sensitive",
  "competitor-locked": "Competitor Locked",
  "time-limited": "Time Limited",
};

const RISK_BAND_STYLES = {
  high: "bg-red-500/10 text-red-400 border border-red-500/20",
  medium: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
  low: "bg-green-500/10 text-green-400 border border-green-500/20",
};

export default function FieldReadPage() {
  const router = useRouter();
  const session = useSessionStore((s) => s.session);
  const setPhase = useSessionStore((s) => s.setPhase);

  const strategy = useMemo(() => {
    if (!session?.business) return null;
    const { type, leadSource, constraints } = session.business;
    return generateStrategy(type, leadSource, constraints);
  }, [session?.business]);

  if (!session) {
    return (
      <div className="p-6 text-sm text-gray-500">
        No active session.{" "}
        <button
          onClick={() => router.push("/")}
          className="text-[#4DA3FF] hover:underline"
        >
          Go home
        </button>
      </div>
    );
  }

  if (!session.business || !strategy) {
    return (
      <div className="p-6 text-sm text-gray-500">
        No lead profile.{" "}
        <button
          onClick={() => router.push(`/session/${session.id}/intake`)}
          className="text-[#4DA3FF] hover:underline"
        >
          Fill out intake
        </button>
      </div>
    );
  }

  const { business } = session;
  const intel = session.preCallIntel;
  const tone = TONE_LABELS[strategy.coachingTone];
  const hasConstraints = business.constraints.length > 0;

  const handleEnterSession = () => {
    setPhase("live-demo");
    router.push(`/session/${session.id}/live-demo`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 py-2">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.16em] text-gray-500">
            Field Read
          </div>
          <h1 className="mt-1 text-2xl font-semibold text-white">
            {business.name}
          </h1>
          <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
            <span className="capitalize">{business.type.replace("-", " ")}</span>
            <span className="text-gray-700">·</span>
            <span className="capitalize">{business.leadSource.replace("-", " ")}</span>
            {intel && (
              <>
                <span className="text-gray-700">·</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${RISK_BAND_STYLES[intel.riskBand]}`}
                >
                  {intel.riskBand.toUpperCase()} RISK
                </span>
              </>
            )}
          </div>
        </div>

        <div className={`rounded-full border px-3 py-1 text-xs font-medium ${tone.color}`}>
          {tone.label} Tone
        </div>
      </div>

      {/* Main grid — scan + act */}
      <div className="grid gap-5 md:grid-cols-5">
        {/* LEFT: Scan column (3/5) */}
        <div className="space-y-4 md:col-span-3">
          {/* Opener */}
          <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <div className="mb-2 text-xs uppercase tracking-[0.16em] text-gray-500">
              Your Opener
            </div>
            {hasConstraints ? (
              <>
                <p className="text-sm leading-relaxed text-white">
                  {strategy.openerVariant}
                </p>
                <div className="mt-3 border-t border-[#1C2430] pt-3 text-xs leading-relaxed text-gray-500">
                  Standard: {strategy.opener}
                </div>
              </>
            ) : (
              <p className="text-sm leading-relaxed text-white">{strategy.opener}</p>
            )}
          </section>

          {/* Discovery Questions */}
          <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <div className="mb-3 text-xs uppercase tracking-[0.16em] text-gray-500">
              Discovery Questions
            </div>
            <ol className="space-y-3">
              {strategy.discoveryQuestions.map((q, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1C2430] text-[10px] font-medium text-gray-500">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-gray-300">{q}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Opportunity Angle */}
          <section className="rounded-2xl border border-[#4DA3FF]/20 bg-[#4DA3FF]/5 p-5">
            <div className="mb-1.5 text-xs uppercase tracking-[0.16em] text-[#4DA3FF]/70">
              Opportunity Angle
            </div>
            <p className="text-sm font-medium text-[#4DA3FF]">
              {strategy.opportunityAngle}
            </p>
          </section>
        </div>

        {/* RIGHT: Think + Act column (2/5) */}
        <div className="space-y-4 md:col-span-2">
          {/* Risk Flags */}
          <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-4">
            <div className="mb-3 text-xs uppercase tracking-[0.16em] text-gray-500">
              Risk Flags
            </div>
            <ul className="space-y-2.5">
              {strategy.riskFlags.map((flag, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400/70" />
                  <span className="text-xs leading-relaxed text-gray-400">{flag}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Active Constraints → System Impact */}
          {hasConstraints && (
            <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-4">
              <div className="mb-3 text-xs uppercase tracking-[0.16em] text-gray-500">
                Constraint Adjustments
              </div>
              <div className="space-y-3">
                {business.constraints.map((c) => (
                  <div key={c}>
                    <div className="mb-1 flex items-center gap-2">
                      <span className="rounded-full border border-[#1C2430] px-2 py-0.5 text-[10px] font-medium text-gray-400">
                        {CONSTRAINT_LABELS[c]}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-gray-500">
                      {strategy.constraintNotes[business.constraints.indexOf(c)]}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Coaching Tone */}
          <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-4">
            <div className="mb-2 text-xs uppercase tracking-[0.16em] text-gray-500">
              Coaching Mode
            </div>
            <div className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${tone.color}`}>
              {tone.label}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">{tone.desc}</p>
          </section>

          {/* Recovery Line */}
          <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-4">
            <div className="mb-2 text-xs uppercase tracking-[0.16em] text-gray-500">
              Recovery Line
            </div>
            <p className="text-xs italic leading-relaxed text-gray-400">
              "{strategy.recoveryLine}"
            </p>
          </section>

          {/* Current system if provided */}
          {business.currentSystem && (
            <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-4">
              <div className="mb-1 text-xs uppercase tracking-[0.16em] text-gray-500">
                Current System
              </div>
              <p className="text-sm text-gray-300">{business.currentSystem}</p>
            </section>
          )}

          {/* Field notes if provided */}
          {business.notes && (
            <section className="rounded-2xl border border-[#1C2430] bg-[#0D1117] p-4">
              <div className="mb-1 text-xs uppercase tracking-[0.16em] text-gray-500">
                Field Notes
              </div>
              <p className="text-xs leading-relaxed text-gray-400">{business.notes}</p>
            </section>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="flex items-center gap-3 border-t border-[#1C2430] pt-4">
        <button
          onClick={handleEnterSession}
          className="rounded-xl bg-[#4DA3FF] px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
        >
          Enter Live Session
        </button>
        <button
          onClick={() => router.push(`/session/${session.id}/intake`)}
          className="rounded-xl border border-[#1C2430] bg-[#0F141B] px-4 py-3 text-sm text-gray-500 transition hover:text-gray-300"
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
}
