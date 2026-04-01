import { ReactNode } from "react";

type PublicPrivateSplitProps = {
  publicPane: ReactNode;
  privatePane: ReactNode;
  className?: string;
};

export function PublicPrivateSplit({
  publicPane,
  privatePane,
  className = "",
}: PublicPrivateSplitProps) {
  return (
    <div className={`grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] ${className}`}>
      <section className="min-h-[520px] rounded-2xl border border-[#1C2430] bg-[#0D1117] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        {publicPane}
      </section>

      <aside className="h-fit rounded-2xl border border-[#1C2430] bg-[#0D1117] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] lg:sticky lg:top-6">
        {privatePane}
      </aside>
    </div>
  );
}
