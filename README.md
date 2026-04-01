# Axiom Signal — Phase V2B Production Foundation

This package is a **drop-in replacement bundle** for the refined core system.
It is intended to be merged into your existing Next.js / TypeScript / Tailwind project.

## What is included
- Refined session types
- Disposition model
- Zustand session store
- Sales playbook engine
- Disposition engine
- Scoring engine
- Premium logo component
- Live coaching overlay
- Refined topbar
- Public/private split layout
- Demo engine UI
- Example disposition page
- Example recap page
- Example root app layout wrapper

## Replace these files if they already exist
- `types/session.ts`
- `store/sessionStore.ts`
- `lib/flows/salesEngine.ts`
- `components/demo/DemoEngine.tsx`
- `components/layout/topbar.tsx`

## Add these new files if they do not exist
- `types/disposition.ts`
- `lib/flows/dispositionEngine.ts`
- `lib/flows/scoringEngine.ts`
- `components/brand/Logo.tsx`
- `components/coaching/LiveCoachingOverlay.tsx`
- `components/layout/PublicPrivateSplit.tsx`
- `app/session/[sessionId]/disposition/page.tsx`
- `app/session/[sessionId]/recap/page.tsx`
- `app/app-layout.tsx`

## Notes
- This package assumes your project already has:
  - Next.js App Router
  - React
  - TypeScript
  - Tailwind CSS
  - Zustand
  - path alias `@/`
- The included pages are foundation-level examples and may need route import alignment with your repo.
- This is a **serious MVP foundation**, not a full production SaaS backend.

## Recommended install
```bash
npm install zustand
```
