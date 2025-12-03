AFRIQUADIS - Features scaffold
=================================

This repository now contains UI scaffolds and a sample DB schema for the AFRIQUADIS - Santé Intelligente project.

What I added:

- UI components (lightweight scaffolds):
  - `src/components/Auth/SignIn.tsx`, `SignUp.tsx`
  - `src/components/Dashboard/MainDashboard.tsx`
  - `src/components/AI/SymptomSearch.tsx`
  - `src/components/Chat/MedicalAssistant.tsx`
  - `src/components/Teleconsultation/Teleconsultation.tsx`
  - `src/components/Health/HealthTracker.tsx`
  - `src/components/SOS/SOSButton.tsx`
  - `src/components/Marketplace/Marketplace.tsx`
  - `src/components/Social/SocialFeed.tsx`

- Pages exposing the scaffolds:
  - `src/app/dashboard/page.tsx`
  - `src/app/marketplace/page.tsx`
  - `src/app/teleconsultation/page.tsx`

- Database schema (Postgres with example RLS policies): `db/schema.sql`

Notes & next steps:

- The DB schema uses PostgreSQL with example RLS policies. You mentioned "Bolt Database" — if you need a specific managed product, tell me which one and I will adapt the DDL and RLS to that platform.
- The UI components are lightweight scaffolds (design-focused) using Tailwind classes and glassmorphism styles. They are safe to extend.
- I did not wire authentication flows, payment, or real AI models — those require API keys and backend integration.

How to verify locally:

1. Install dependencies and run a dev server:

```powershell
npm install
npm run dev
```

2. To create a production build:

```powershell
npm run build
```

If you want, I can now:

- Wire NextAuth pages to the new `SignIn`/`SignUp` components
- Integrate a simple OpenAI proxy for symptom search (requires API key)
- Generate SQL migration files for a specific DB provider (Supabase, Neon, or a Bolt product)
- Prepare Capacitor Android packaging (assemble APK) — confirm Android SDK/AVD availability.
