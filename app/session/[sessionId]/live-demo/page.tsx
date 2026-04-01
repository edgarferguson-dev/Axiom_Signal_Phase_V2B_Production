"use client";

import { useRouter } from "next/navigation";
import { useSessionStore } from "@/store/sessionStore";
import DemoEngine from "@/components/demo/DemoEngine";

export default function LiveDemoPage() {
  const router = useRouter();
  const session = useSessionStore((s) => s.session);
  const setPhase = useSessionStore((s) => s.setPhase);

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

  const handleDisposition = () => {
    setPhase("disposition");
    router.push(`/session/${session.id}/disposition`);
  };

  const canDisposition =
    session.objections.length > 0 || session.signals.length > 0;

  return (
    <div className="space-y-6">
      <DemoEngine />

      {canDisposition && (
        <div className="border-t border-[#1C2430] pt-4">
          <button
            onClick={handleDisposition}
            className="rounded-xl border border-[#1C2430] bg-[#0F141B] px-5 py-2.5 text-sm text-gray-400 transition hover:border-[#4DA3FF]/40 hover:text-white"
          >
            Run Disposition Analysis
          </button>
        </div>
      )}
    </div>
  );
}
