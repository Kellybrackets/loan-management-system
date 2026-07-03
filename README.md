# Prime Capital Lending OS

Semi-functional visual prototype scaffold for a fintech loan management platform built with Next.js, TypeScript, Tailwind CSS, shadcn-style UI primitives, Lucide icons, and shared mock data.

## What is included

- Premium fintech app shell with a dark navy sidebar and executive-style topbar
- Prepared routes for dashboard, applications, customers, review, payouts, repayments, collections, reports, integrations, settings, and login
- Shared helper components: `PageHeader`, `StatCard`, and `StatusBadge`
- Lesotho/Maloti-focused demo data in `src/lib/mock-data.ts`
- Global theme tokens and reusable utility helpers

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm run build
```

## Assumptions

- This is a frontend-only demo prototype with mock data only.
- `shadcn/ui` is represented with local shadcn-style component files and config instead of running the CLI interactively.
- `/` redirects to `/dashboard`, and the sidebar "Repayments" item maps to `/loans/active` because that route was requested in the brief.
