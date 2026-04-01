import { ReactNode } from "react";
import { Topbar } from "@/components/layout/topbar";
import { LiveCoachingOverlay } from "@/components/coaching/LiveCoachingOverlay";

type AppLayoutProps = {
  children: ReactNode;
};

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#07090D] text-white">
      <Topbar />
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
      <LiveCoachingOverlay />
    </div>
  );
}
