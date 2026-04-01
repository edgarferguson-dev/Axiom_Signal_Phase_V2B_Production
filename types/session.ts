export type SessionPhase =
  | "intake"
  | "field-read"
  | "live-demo"
  | "closing"
  | "disposition"
  | "recap";

export type Signal = "green" | "yellow" | "red";

export type ObjectionType =
  | "price"
  | "busy"
  | "already-have"
  | "not-interested"
  | "timing";

export type BusinessType =
  | "restaurant"
  | "salon"
  | "plumbing"
  | "electrical"
  | "roofing"
  | "hvac"
  | "dental"
  | "gym"
  | "retail"
  | "landscaping"
  | "auto-repair"
  | "real-estate"
  | "pest-control"
  | "cleaning"
  | "other";

export type LeadSource =
  | "door-knock"
  | "referral"
  | "cold-call"
  | "online-inquiry"
  | "yard-sign"
  | "facebook-ad"
  | "google-ad"
  | "networking"
  | "repeat-customer"
  | "other";

export type Constraint =
  | "gatekeeper"
  | "busy-floor"
  | "no-decision-maker"
  | "price-sensitive"
  | "competitor-locked"
  | "time-limited";

export interface BusinessProfile {
  name: string;
  type: BusinessType;
  currentSystem?: string;
  leadSource: LeadSource;
  constraints: Constraint[];
  notes?: string;
}

export interface PreCallIntel {
  painPattern: string;
  riskBand: "high" | "medium" | "low";
  missedValueEstimate: string;
  keyOpportunities: string[];
  recommendedAngle: string;
}

export interface CoachingPrompt {
  id: string;
  phase: SessionPhase;
  signal: Signal;
  audioCue: string;
  nextMove: string;
  buySignal?: string;
  timestamp: number;
}

export interface SalesStep {
  objection: ObjectionType;
  rebuttal: string;
  benefit: string;
  question: string;
  close: string;
}

export interface PerformanceScore {
  overall: number;
  breakdown: {
    discovery: number;
    positioning: number;
    objectionHandling: number;
    closing: number;
  };
  strengths: string[];
  improvements: string[];
  summary: string;
}

export interface Session {
  id: string;
  phase: SessionPhase;

  business?: BusinessProfile;
  preCallIntel?: PreCallIntel;

  signals: Signal[];
  objections: ObjectionType[];
  salesSteps: SalesStep[];
  coachingPrompts: CoachingPrompt[];

  repNotes?: string;
  score?: PerformanceScore;

  startedAt: number;
  completedAt?: number;
}

export function getLastSignal(session: Session): Signal | undefined {
  return session.signals.at(-1);
}

export function getSignalTrend(session: Session, count = 3): Signal[] {
  return session.signals.slice(-count);
}

export function getSessionDurationMs(session: Session): number {
  return (session.completedAt ?? Date.now()) - session.startedAt;
}

export function getObjectionCoverage(session: Session): number {
  if (session.objections.length === 0) return 1;
  return Math.min(session.salesSteps.length / session.objections.length, 1);
}
