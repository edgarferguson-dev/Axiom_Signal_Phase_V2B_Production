"use client";

import { useRouter } from "next/navigation";
import { useSessionStore } from "@/store/sessionStore";
import { Logo } from "@/components/brand/Logo";

export default function HomePage() {
  const router = useRouter();
  const startSession = useSessionStore((s) => s.startSession);
  const session = useSessionStore((s) => s.session);

  const handleStart = () => {
    startSession();
    // startSession creates a session with id — navigate to intake
    // We read the id after the state update via a callback approach
    setTimeout(() => {
      const id = useSessionStore.getState().session?.id;
      if (id) router.push(`/session/${id}/intake`);
    }, 0);
  };

  // If session already exists, offer to continue
  const handleContinue = () => {
    if (!session) return;
    const phaseRoutes: Record<string, string> = {
      intake: `/session/${session.id}/intake`,
      "field-read": `/session/${session.id}/field-read`,
      "live-demo": `/session/${session.id}/live-demo`,
      closing: `/session/${session.id}/live-demo`,
      disposition: `/session/${session.id}/disposition`,
      recap: `/session/${session.id}/recap`,
    };
    router.push(phaseRoutes[session.phase] ?? `/session/${session.id}/intake`);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#07090D] px-6">
      <div className="w-full max-w-md space-y-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Logo size={32} />
            <div>
              <div className="text-lg font-semibold tracking-wide text-white">
                Axiom Signal
              </div>
              <div className="text-xs text-gray-500">Intelligence Before Action</div>
            </div>
          </div>
          <div className="border-t border-[#1C2430] pt-6">
            <h1 className="text-2xl font-semibold text-white">
              Ready to run a session?
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Enter your lead's profile and get a live strategy brief before you
              make the call. Real-time coaching runs throughout.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleStart}
            className="w-full rounded-xl bg-[#4DA3FF] py-3 text-sm font-semibold text-black transition hover:opacity-90"
          >
            Start New Session
          </button>

          {session && (
            <button
              onClick={handleContinue}
              className="w-full rounded-xl border border-[#1C2430] bg-[#0F141B] py-3 text-sm text-gray-300 transition hover:border-[#4DA3FF]/40 hover:text-white"
            >
              Continue Active Session
              <span className="ml-2 text-xs text-gray-500">
                ({session.phase})
              </span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-[#1C2430] pt-6">
          {[
            { label: "Pre-Call Intel", desc: "Strategy brief before first contact" },
            { label: "Live Coaching", desc: "Signal-aware guidance in real time" },
            { label: "Performance Score", desc: "Structured breakdown after every call" },
          ].map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="text-xs font-medium text-gray-300">{item.label}</div>
              <div className="text-[11px] leading-tight text-gray-600">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
