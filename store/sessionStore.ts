import { create } from "zustand";
import {
  Session,
  SessionPhase,
  ObjectionType,
  SalesStep,
  Signal,
  CoachingPrompt,
  PerformanceScore,
  BusinessProfile,
  PreCallIntel,
  getLastSignal,
  getSignalTrend,
} from "@/types/session";
import type { DispositionResult } from "@/types/disposition";

interface SessionStore {
  session: Session | null;
  disposition: DispositionResult | null;

  // Derived
  lastSignal: Signal | undefined;
  signalTrend: Signal[];

  // Actions
  startSession: (business?: BusinessProfile) => void;
  setPhase: (phase: SessionPhase) => void;
  setBusiness: (business: BusinessProfile) => void;
  setPreCallIntel: (intel: PreCallIntel) => void;
  setRepNotes: (notes: string) => void;

  addObjection: (objection: ObjectionType) => void;
  addSalesStep: (step: SalesStep) => void;
  addSignal: (signal: Signal) => void;
  addCoachingPrompt: (prompt: CoachingPrompt) => void;

  setScore: (score: PerformanceScore) => void;
  setDisposition: (disposition: DispositionResult) => void;
  endSession: () => void;
  reset: () => void;
}

function newSessionId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export const useSessionStore = create<SessionStore>((set, get) => ({
  session: null,
  disposition: null,
  lastSignal: undefined,
  signalTrend: [],

  startSession: (business) => {
    const session: Session = {
      id: newSessionId(),
      phase: business ? "field-read" : "intake",
      business,
      signals: [],
      objections: [],
      salesSteps: [],
      coachingPrompts: [],
      startedAt: Date.now(),
    };
    set({ session, disposition: null, lastSignal: undefined, signalTrend: [] });
  },

  setPhase: (phase) =>
    set((state) => ({
      session: state.session ? { ...state.session, phase } : null,
    })),

  setBusiness: (business) =>
    set((state) => ({
      session: state.session ? { ...state.session, business } : null,
    })),

  setPreCallIntel: (preCallIntel) =>
    set((state) => ({
      session: state.session ? { ...state.session, preCallIntel } : null,
    })),

  setRepNotes: (repNotes) =>
    set((state) => ({
      session: state.session ? { ...state.session, repNotes } : null,
    })),

  addObjection: (objection) =>
    set((state) => ({
      session: state.session
        ? { ...state.session, objections: [...state.session.objections, objection] }
        : null,
    })),

  addSalesStep: (step) =>
    set((state) => ({
      session: state.session
        ? { ...state.session, salesSteps: [...state.session.salesSteps, step] }
        : null,
    })),

  addSignal: (signal) =>
    set((state) => {
      if (!state.session) return {};
      const updated = { ...state.session, signals: [...state.session.signals, signal] };
      return {
        session: updated,
        lastSignal: getLastSignal(updated),
        signalTrend: getSignalTrend(updated),
      };
    }),

  addCoachingPrompt: (prompt) =>
    set((state) => ({
      session: state.session
        ? { ...state.session, coachingPrompts: [...state.session.coachingPrompts, prompt] }
        : null,
    })),

  setScore: (score) =>
    set((state) => ({
      session: state.session ? { ...state.session, score } : null,
    })),

  setDisposition: (disposition) => set({ disposition }),

  endSession: () =>
    set((state) => ({
      session: state.session
        ? { ...state.session, completedAt: Date.now() }
        : null,
    })),

  reset: () =>
    set({ session: null, disposition: null, lastSignal: undefined, signalTrend: [] }),
}));
