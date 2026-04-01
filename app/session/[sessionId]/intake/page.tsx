"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSessionStore } from "@/store/sessionStore";
import { generateStrategy } from "@/lib/flows/intelEngine";
import type {
  BusinessType,
  LeadSource,
  Constraint,
  BusinessProfile,
} from "@/types/session";

// ─── Option maps ─────────────────────────────────────────────────────────────

const BUSINESS_TYPES: { value: BusinessType; label: string }[] = [
  { value: "restaurant", label: "Restaurant" },
  { value: "salon", label: "Salon / Barbershop" },
  { value: "plumbing", label: "Plumbing" },
  { value: "electrical", label: "Electrical" },
  { value: "roofing", label: "Roofing" },
  { value: "hvac", label: "HVAC" },
  { value: "dental", label: "Dental / Medical" },
  { value: "gym", label: "Gym / Fitness Studio" },
  { value: "retail", label: "Retail" },
  { value: "landscaping", label: "Landscaping" },
  { value: "auto-repair", label: "Auto Repair" },
  { value: "real-estate", label: "Real Estate" },
  { value: "pest-control", label: "Pest Control" },
  { value: "cleaning", label: "Cleaning Service" },
  { value: "other", label: "Other" },
];

const LEAD_SOURCES: { value: LeadSource; label: string }[] = [
  { value: "door-knock", label: "Door Knock" },
  { value: "referral", label: "Referral" },
  { value: "cold-call", label: "Cold Call" },
  { value: "online-inquiry", label: "Online Inquiry" },
  { value: "yard-sign", label: "Yard Sign" },
  { value: "facebook-ad", label: "Facebook Ad" },
  { value: "google-ad", label: "Google Ad" },
  { value: "networking", label: "Networking Event" },
  { value: "repeat-customer", label: "Repeat Customer" },
  { value: "other", label: "Other" },
];

const CONSTRAINTS: { value: Constraint; label: string; sub: string }[] = [
  { value: "gatekeeper", label: "Gatekeeper", sub: "Need to get past someone first" },
  { value: "busy-floor", label: "Busy Floor", sub: "Visibly active, no idle time" },
  { value: "no-decision-maker", label: "No DM Present", sub: "Decision maker isn't available" },
  { value: "price-sensitive", label: "Price Sensitive", sub: "Budget or cost is a known concern" },
  { value: "competitor-locked", label: "Competitor Locked", sub: "Currently using another tool" },
  { value: "time-limited", label: "Time Limited", sub: "Very short window to make your case" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function IntakePage() {
  const router = useRouter();
  const session = useSessionStore((s) => s.session);
  const setBusiness = useSessionStore((s) => s.setBusiness);
  const setPreCallIntel = useSessionStore((s) => s.setPreCallIntel);
  const setPhase = useSessionStore((s) => s.setPhase);

  const [name, setName] = useState("");
  const [type, setType] = useState<BusinessType>("other");
  const [leadSource, setLeadSource] = useState<LeadSource>("cold-call");
  const [currentSystem, setCurrentSystem] = useState("");
  const [constraints, setConstraints] = useState<Constraint[]>([]);
  const [notes, setNotes] = useState("");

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

  const toggleConstraint = (c: Constraint) => {
    setConstraints((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const handleSubmit = () => {
    if (!name.trim()) return;

    const business: BusinessProfile = {
      name: name.trim(),
      type,
      leadSource,
      constraints,
      currentSystem: currentSystem.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    const strategy = generateStrategy(type, leadSource, constraints);

    setBusiness(business);
    setPreCallIntel({
      painPattern: strategy.opportunityAngle,
      riskBand:
        constraints.length >= 2 ? "high" : constraints.length === 1 ? "medium" : "low",
      missedValueEstimate: "Estimated 2–5 leads/week not being captured",
      keyOpportunities: strategy.discoveryQuestions,
      recommendedAngle: strategy.opener,
    });
    setPhase("field-read");
    router.push(`/session/${session.id}/field-read`);
  };

  const isValid = name.trim().length > 0;

  return (
    <div className="mx-auto max-w-xl space-y-8 py-2">
      <div>
        <div className="text-xs uppercase tracking-[0.16em] text-gray-500">
          Pre-Call Setup
        </div>
        <h1 className="mt-1 text-2xl font-semibold text-white">Lead Profile</h1>
        <p className="mt-1 text-sm text-gray-500">
          Fill this in before you approach. The system generates your strategy brief from this.
        </p>
      </div>

      <div className="space-y-5">
        {/* Business Name */}
        <div>
          <label className="mb-1.5 block text-xs text-gray-400">
            Business Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Russo's Plumbing"
            className="w-full rounded-xl border border-[#1C2430] bg-[#0F141B] px-4 py-2.5 text-sm text-white placeholder-gray-600 outline-none transition focus:border-[#4DA3FF]/50 focus:ring-0"
          />
        </div>

        {/* Business Type + Lead Source — side by side */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-xs text-gray-400">
              Business Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as BusinessType)}
              className="w-full rounded-xl border border-[#1C2430] bg-[#0F141B] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#4DA3FF]/50"
            >
              {BUSINESS_TYPES.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-gray-400">
              Lead Source
            </label>
            <select
              value={leadSource}
              onChange={(e) => setLeadSource(e.target.value as LeadSource)}
              className="w-full rounded-xl border border-[#1C2430] bg-[#0F141B] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#4DA3FF]/50"
            >
              {LEAD_SOURCES.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Constraints */}
        <div>
          <label className="mb-2 block text-xs text-gray-400">
            Active Constraints{" "}
            <span className="text-gray-600">(select all that apply)</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {CONSTRAINTS.map((c) => {
              const active = constraints.includes(c.value);
              return (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => toggleConstraint(c.value)}
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? "border-[#4DA3FF]/50 bg-[#4DA3FF]/10"
                      : "border-[#1C2430] bg-[#0F141B] hover:border-[#1C2430] hover:bg-[#131920]"
                  }`}
                >
                  <div
                    className={`text-xs font-medium ${
                      active ? "text-[#4DA3FF]" : "text-gray-300"
                    }`}
                  >
                    {c.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-gray-600">{c.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Current System — optional */}
        <div>
          <label className="mb-1.5 block text-xs text-gray-400">
            Current System{" "}
            <span className="text-gray-600">(optional)</span>
          </label>
          <input
            type="text"
            value={currentSystem}
            onChange={(e) => setCurrentSystem(e.target.value)}
            placeholder="e.g. Housecall Pro, nothing, Google voicemail"
            className="w-full rounded-xl border border-[#1C2430] bg-[#0F141B] px-4 py-2.5 text-sm text-white placeholder-gray-600 outline-none transition focus:border-[#4DA3FF]/50"
          />
        </div>

        {/* Notes — optional */}
        <div>
          <label className="mb-1.5 block text-xs text-gray-400">
            Field Notes{" "}
            <span className="text-gray-600">(optional)</span>
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Anything relevant — mood, what you saw, prior interaction..."
            rows={2}
            className="w-full resize-none rounded-xl border border-[#1C2430] bg-[#0F141B] px-4 py-2.5 text-sm text-white placeholder-gray-600 outline-none transition focus:border-[#4DA3FF]/50"
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!isValid}
        className="w-full rounded-xl bg-[#4DA3FF] py-3 text-sm font-semibold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Generate Strategy Brief
      </button>
    </div>
  );
}
