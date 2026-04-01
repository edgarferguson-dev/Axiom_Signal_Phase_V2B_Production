import type { BusinessType, LeadSource, Constraint } from "@/types/session";

// ─── Output contract ────────────────────────────────────────────────────────

export interface StrategyPackage {
  opener: string;
  openerVariant: string;
  discoveryQuestions: string[];
  riskFlags: string[];
  opportunityAngle: string;
  coachingTone: "assertive" | "consultative" | "soft";
  recoveryLine: string;
  constraintNotes: string[];
}

// ─── Base strategies per business type ─────────────────────────────────────

type BaseStrategy = {
  opener: string;
  discoveryQuestions: string[];
  riskFlags: string[];
  opportunityAngle: string;
};

const BUSINESS_STRATEGIES: Record<BusinessType, BaseStrategy> = {
  restaurant: {
    opener:
      "I work with restaurants to catch the calls and messages that come in when your team is in the weeds — keeping leads from going to the place down the street.",
    discoveryQuestions: [
      "How do you handle reservation calls during peak service hours?",
      "What happens when someone messages after close and you don't see it until morning?",
      "Do you have a sense of how many inquiries you lose in a typical week?",
    ],
    riskFlags: [
      "Owner may be mid-service — expect a short window",
      "High price sensitivity in hospitality",
      "May already use OpenTable or Yelp tools",
    ],
    opportunityAngle: "Off-hours coverage and missed reservation capture",
  },
  salon: {
    opener:
      "I help salons recover the appointments that slip through when your chair is full and your phone rings.",
    discoveryQuestions: [
      "How do you handle booking requests when all your stylists are with clients?",
      "What's your biggest bottleneck — new clients or returning ones going quiet?",
      "How are you currently reminding clients to rebook?",
    ],
    riskFlags: [
      "Single-owner decision — needs to feel personal, not corporate",
      "May already use Square or Booksy for scheduling",
      "Missed calls may not register as revenue loss yet",
    ],
    opportunityAngle: "Rebooking automation and missed-call recovery",
  },
  plumbing: {
    opener:
      "I work with plumbers to make sure the emergency calls that come in after hours don't go straight to a competitor.",
    discoveryQuestions: [
      "When you're on a job site, how are after-hours calls handled?",
      "Do you have any way to qualify leads before your dispatcher calls them back?",
      "What's your typical response time from first contact to first callback?",
    ],
    riskFlags: [
      "Owner likely in the field — attention window is short",
      "May have an answering service already",
      "High-urgency leads expect instant response",
    ],
    opportunityAngle: "After-hours lead capture and emergency response speed",
  },
  electrical: {
    opener:
      "I help electrical contractors make sure the jobs they quote on Friday don't get awarded to someone else by Monday.",
    discoveryQuestions: [
      "How do you follow up on estimates that go quiet after you send them?",
      "How quickly can a new inquiry expect to hear back from your team?",
      "What percentage of your work comes from repeat clients vs new leads?",
    ],
    riskFlags: [
      "Commercial vs residential needs a different angle",
      "Estimate follow-up gap is common and costly",
      "Decision cycles are longer on commercial work",
    ],
    opportunityAngle: "Estimate follow-up and quote-to-close gap",
  },
  roofing: {
    opener:
      "I help roofing companies lock in jobs from the leads they generate before the storm chasers get there first.",
    discoveryQuestions: [
      "What's your current lead response time after someone calls in or fills out a form?",
      "How do you handle leads that come in outside of business hours?",
      "What's your close rate on estimates — do you have a sense of how many go cold?",
    ],
    riskFlags: [
      "Highly seasonal — timing matters for framing",
      "Storm season creates a lead spike that overwhelms response capacity",
      "Lots of competition on lead platforms",
    ],
    opportunityAngle: "Speed-to-lead and estimate follow-through during peak season",
  },
  hvac: {
    opener:
      "I help HVAC companies make sure service calls that come in when your techs are booked out still land with you instead of the next company on Google.",
    discoveryQuestions: [
      "How do you manage overflow inquiries during your busiest weeks?",
      "What happens to a lead that calls after hours or on weekends?",
      "How do you stay in front of maintenance clients so they don't call someone new each year?",
    ],
    riskFlags: [
      "Peaks in summer and winter — capacity is a real concern",
      "Maintenance contract retention is undervalued",
      "May have dispatch software that feels like enough",
    ],
    opportunityAngle: "Overflow capture and maintenance renewal automation",
  },
  dental: {
    opener:
      "I work with dental practices to recover new patient inquiries that go to voicemail and never convert.",
    discoveryQuestions: [
      "What's your current process when a new patient calls and can't reach scheduling?",
      "How many new patient inquiries would you estimate go unanswered in a week?",
      "Do you have any automated follow-up for missed calls or contact form submissions?",
    ],
    riskFlags: [
      "Front desk may already feel stretched",
      "HIPAA awareness — don't over-promise on data handling",
      "Owner may defer to office manager for this decision",
    ],
    opportunityAngle: "New patient capture and after-hours inquiry conversion",
  },
  gym: {
    opener:
      "I help fitness studios turn the leads that come in after hours into members — before they sign up at the gym down the street.",
    discoveryQuestions: [
      "What happens when someone inquires about membership after your front desk closes?",
      "How do you follow up with trial or free-class leads who go quiet?",
      "What's your current inquiry-to-membership conversion rate?",
    ],
    riskFlags: [
      "High churn industry — quick wins are visible",
      "May already use Mindbody or similar platforms",
      "Price sensitivity if competing on value vs premium",
    ],
    opportunityAngle: "After-hours lead capture and trial follow-up automation",
  },
  retail: {
    opener:
      "I work with retail stores to make sure online inquiries and messages don't go cold before the customer walks in.",
    discoveryQuestions: [
      "How do you respond to online messages or social DMs when the store is busy?",
      "What's your approach to bringing back customers who haven't purchased in a while?",
      "Do you have any system for following up with customers who expressed interest but didn't buy?",
    ],
    riskFlags: [
      "Brick-and-mortar vs online split complicates the conversation",
      "May view marketing tools as a cost center",
      "Seasonal spikes may make timing feel off",
    ],
    opportunityAngle: "Re-engagement and digital-to-door conversion",
  },
  landscaping: {
    opener:
      "I help landscaping companies lock in spring bookings before the customer gets three other quotes.",
    discoveryQuestions: [
      "How quickly do you respond to new quote requests in the spring?",
      "What happens to a lead that calls on a Saturday when your crew is out?",
      "Do you have a system for re-engaging previous clients before the season starts?",
    ],
    riskFlags: [
      "Highly seasonal — early season is the critical window",
      "Owner likely in the field — limited desk time",
      "Competitive bidding environment means speed wins",
    ],
    opportunityAngle: "Speed-to-quote and pre-season client re-engagement",
  },
  "auto-repair": {
    opener:
      "I help auto shops recover the customers who called, didn't get through, and took their car somewhere else.",
    discoveryQuestions: [
      "What's the call experience like when your service desk is full?",
      "How do you handle after-hours appointment requests?",
      "Do you reach back out to customers who haven't been in for service in over a year?",
    ],
    riskFlags: [
      "Service advisors are the decision bottleneck",
      "May have existing scheduling or DMS software",
      "Loyalty and retention angle is stronger than new acquisition",
    ],
    opportunityAngle: "Missed-call recovery and retention-based service reminders",
  },
  "real-estate": {
    opener:
      "I work with agents and teams to make sure new buyer and seller inquiries get a response within minutes — not hours.",
    discoveryQuestions: [
      "What's your current response time when a new lead texts or fills out a form after seeing a listing?",
      "How do you follow up with leads that go cold after an initial inquiry?",
      "Are you handling leads solo or do you have someone managing your pipeline?",
    ],
    riskFlags: [
      "Already using a CRM — need to find the gap it leaves",
      "Speed-to-lead is critical and they know it",
      "May be skeptical of another tool adding noise",
    ],
    opportunityAngle: "Instant lead response and stale-lead re-engagement",
  },
  "pest-control": {
    opener:
      "I help pest control companies make sure the emergency calls that come in at 9pm don't go straight to Terminix.",
    discoveryQuestions: [
      "What's the experience like for someone who calls after business hours with an urgent issue?",
      "How do you follow up on estimates that don't convert the same day?",
      "How much of your work is residential vs commercial contracts?",
    ],
    riskFlags: [
      "Emergency framing is key — urgency is the primary buying trigger",
      "Seasonal spikes around summer and fall",
      "National competitors have 24/7 infrastructure",
    ],
    opportunityAngle: "After-hours urgency capture and estimate follow-up",
  },
  cleaning: {
    opener:
      "I help cleaning businesses convert inquiries into booked jobs before the prospect has time to get three other quotes.",
    discoveryQuestions: [
      "How quickly do you get back to someone who requests a quote?",
      "What happens to leads that come in over the weekend or evenings?",
      "Are you focused more on one-time cleans or recurring clients — and which do you want more of?",
    ],
    riskFlags: [
      "High competition and price-sensitive market",
      "Owner may be doing the cleaning — limited admin time",
      "Recurring vs one-time split matters for the pitch",
    ],
    opportunityAngle: "Quote speed and recurring client conversion",
  },
  other: {
    opener:
      "I help local businesses make sure the leads they generate actually turn into customers — not missed calls and lost opportunities.",
    discoveryQuestions: [
      "What's your current process when a new inquiry comes in?",
      "How quickly does a new lead typically hear back from your team?",
      "What's the biggest gap between where leads come from and where they end up?",
    ],
    riskFlags: [
      "Unknown industry — discovery is critical before pitching",
      "Don't over-assume pain — ask first",
      "Generalist positioning needs a sharp diagnostic question to get specific",
    ],
    opportunityAngle: "Lead response speed and inquiry-to-conversion gap",
  },
};

// ─── Lead source modifiers ──────────────────────────────────────────────────

type LeadSourceModifier = {
  openerPrefix: string | null;
  riskNote: string;
  toneBias: "assertive" | "consultative" | "soft";
};

const LEAD_SOURCE_MODIFIERS: Record<LeadSource, LeadSourceModifier> = {
  "door-knock": {
    openerPrefix: "I'm stopping by today — ",
    riskNote: "Cold approach — trust gap is high. Lead with a pattern interrupt, not a pitch.",
    toneBias: "soft",
  },
  referral: {
    openerPrefix: "I was referred by a mutual contact — ",
    riskNote: "Referral trust is pre-built. Move to discovery faster than usual.",
    toneBias: "consultative",
  },
  "cold-call": {
    openerPrefix: null,
    riskNote: "Cold call — expect pushback in the first 10 seconds. Open with a tension hook.",
    toneBias: "assertive",
  },
  "online-inquiry": {
    openerPrefix: "You reached out online recently — ",
    riskNote: "Prospect showed intent. Don't re-pitch — confirm what they were looking for.",
    toneBias: "consultative",
  },
  "yard-sign": {
    openerPrefix: "You may have seen our work nearby — ",
    riskNote: "Neighbor proof is your strongest asset. Use it early.",
    toneBias: "soft",
  },
  "facebook-ad": {
    openerPrefix: "You responded to one of our ads — ",
    riskNote: "Ad leads are often comparison shopping. Speed and specificity win.",
    toneBias: "assertive",
  },
  "google-ad": {
    openerPrefix: "You came through our Google listing — ",
    riskNote: "High intent. They searched for a solution — confirm you have it fast.",
    toneBias: "assertive",
  },
  networking: {
    openerPrefix: "We connected recently — ",
    riskNote: "In-person connection. Lean on the relationship, not the product.",
    toneBias: "soft",
  },
  "repeat-customer": {
    openerPrefix: "You've worked with us before — ",
    riskNote: "Past client. Acknowledge history, then lead with what's new or improved.",
    toneBias: "consultative",
  },
  other: {
    openerPrefix: null,
    riskNote: "Unknown lead source — treat as cold until you can qualify intent.",
    toneBias: "consultative",
  },
};

// ─── Constraint modifiers ───────────────────────────────────────────────────

type ConstraintModifier = {
  openerAdjustment: string;
  toneShift: "softer" | "faster" | "diagnostic";
  recoveryLine: string;
};

const CONSTRAINT_MODIFIERS: Record<Constraint, ConstraintModifier> = {
  gatekeeper: {
    openerAdjustment:
      "Lead with the gatekeeper's win — reference saving their boss time or making them look good by passing this along.",
    toneShift: "softer",
    recoveryLine:
      "I completely understand — could you let them know I called? I'll make it worth 90 seconds of their time.",
  },
  "busy-floor": {
    openerAdjustment:
      "Open fast — state your point in under 15 seconds and ask for 2 minutes, not a full conversation.",
    toneShift: "faster",
    recoveryLine:
      "I can hear it's not a good time — when's better? I'll call back in exactly that window.",
  },
  "no-decision-maker": {
    openerAdjustment:
      "Qualify early — ask who handles this kind of decision before investing in the pitch.",
    toneShift: "diagnostic",
    recoveryLine:
      "Got it — who would be the right person to run this by? I want to make sure it lands with the right person.",
  },
  "price-sensitive": {
    openerAdjustment:
      "Lead with ROI language, not tool language. Frame cost as a daily number, not a monthly fee.",
    toneShift: "softer",
    recoveryLine:
      "We keep the first step small on purpose — you see it earn its place before you decide anything bigger.",
  },
  "competitor-locked": {
    openerAdjustment:
      "Don't challenge the incumbent — ask what it doesn't do. Find the gap, not the fight.",
    toneShift: "diagnostic",
    recoveryLine:
      "I'm not asking you to switch — I'm just asking if there's one thing you wish it handled better.",
  },
  "time-limited": {
    openerAdjustment:
      "Lead with your single most relevant result. No preamble — open with impact.",
    toneShift: "faster",
    recoveryLine:
      "Fair enough — can I send you one thing in writing? Takes 30 seconds to read.",
  },
};

// ─── Generator ──────────────────────────────────────────────────────────────

export function generateStrategy(
  businessType: BusinessType,
  leadSource: LeadSource,
  constraints: Constraint[]
): StrategyPackage {
  const base = BUSINESS_STRATEGIES[businessType] ?? BUSINESS_STRATEGIES.other;
  const sourceMod = LEAD_SOURCE_MODIFIERS[leadSource] ?? LEAD_SOURCE_MODIFIERS.other;

  // Build standard opener with source prefix
  const opener = sourceMod.openerPrefix
    ? sourceMod.openerPrefix +
      base.opener.charAt(0).toLowerCase() +
      base.opener.slice(1)
    : base.opener;

  // Primary constraint drives opener variant and recovery
  const primaryConstraint = constraints[0] ?? null;
  const constraintMod = primaryConstraint
    ? CONSTRAINT_MODIFIERS[primaryConstraint]
    : null;

  const openerVariant = constraintMod?.openerAdjustment ?? opener;

  // Coaching tone: source sets baseline, constraint can shift it
  let coachingTone: StrategyPackage["coachingTone"] = sourceMod.toneBias;
  if (constraintMod) {
    if (constraintMod.toneShift === "softer") coachingTone = "soft";
    if (constraintMod.toneShift === "faster") coachingTone = "assertive";
    if (constraintMod.toneShift === "diagnostic") coachingTone = "consultative";
  }

  // Collect all constraint-aware notes
  const constraintNotes: string[] = constraints
    .map((c) => CONSTRAINT_MODIFIERS[c]?.openerAdjustment)
    .filter((n): n is string => !!n);

  // Recovery line from primary constraint, else generic
  const recoveryLine =
    constraintMod?.recoveryLine ??
    "Let me send you something short in writing — you can look it over when the timing's better.";

  // Risk flags: base + lead source insight
  const riskFlags = [
    ...base.riskFlags,
    sourceMod.riskNote,
  ];

  return {
    opener,
    openerVariant,
    discoveryQuestions: base.discoveryQuestions,
    riskFlags,
    opportunityAngle: base.opportunityAngle,
    coachingTone,
    recoveryLine,
    constraintNotes,
  };
}
