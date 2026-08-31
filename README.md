# OneEar — Web Application

A production-ready marketing site + authenticated dashboard for OneEar,
built with React, TypeScript, Tailwind CSS, and Supabase.

> **Build note:** This codebase was hand-written and carefully reviewed for
> correctness (types, imports, Tailwind classes), but it has **not been
> compiled or run** in the environment that generated it — that environment
> had no network access to npm's registry. Run `npm install` and `npm run
> build` yourself as the first step; if TypeScript surfaces anything, it'll
> almost certainly be a small, easy fix (see Troubleshooting below).

## Tech stack

- **Frontend:** React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion
- **Backend:** Supabase (PostgreSQL, Auth, Storage, Row Level Security)
- **Routing:** React Router v6

## 1. Install dependencies

```bash
npm install
```

## 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. In your project's SQL Editor, run the migration file at
   `supabase/migrations/0001_init.sql`. This creates all tables, RLS
   policies, the `avatars` storage bucket, and a trigger that
   auto-provisions a profile/settings/subscription row on signup.
3. In **Authentication → Providers**, email/password is enabled by
   default. To enable "Continue with Google," turn on the Google
   provider and add your OAuth client ID/secret there.
4. Copy your project URL and anon key from **Settings → API**.

## 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 4. Run locally

```bash
npm run dev
```

Visit `http://localhost:5173`.

## 5. Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to Vercel, Netlify, or any
static host — set the same two environment variables in your hosting
provider's dashboard.

**Vercel:** Import the repo, set the env vars, and it auto-detects Vite.
**Netlify:** Build command `npm run build`, publish directory `dist`.

## Project structure

```
src/
  components/
    icons/       — Logo (SVG)
    ui/          — Button, GlassCard, Input, Accordion, Tabs, Toggle, etc.
    layout/      — Navbar, Footer, Sidebar, DashboardLayout, ProtectedRoute
    sections/    — Homepage sections (Hero, Features, Stats, FAQ, etc.)
  context/       — AuthContext (Supabase session), ToastContext
  hooks/         — useProfile, useDevices, useActivity, useSettings
  lib/           — Supabase client
  pages/         — One file per route
  types/         — Database row types matching the SQL schema
supabase/
  migrations/    — SQL schema, RLS policies, storage bucket setup
```

## What's real vs. what's a placeholder

- **Real:** All copy, all Supabase auth/database/storage wiring, the
  contact form (writes to `contact_submissions`), profile editing and
  avatar upload, settings persistence, RLS policies scoping every table
  to `auth.uid()`.
- **Placeholder, by necessity:**
  - **Testimonials** (Home page) — clearly marked in
    `src/components/sections/TestimonialsSection.tsx` as sample quotes.
    Swap the `TESTIMONIALS` array with real customer quotes once you
    have them.
  - **Privacy Policy / Terms of Service** (`src/pages/Legal.tsx`) —
    these need actual legal drafting; the placeholder text says so
    explicitly rather than pretending to be real policy.
  - **Account deletion** (Settings → Account tab) — deleting an
    `auth.users` row requires the Supabase **service role key**, which
    must never ship in frontend code. The button currently shows a
    message directing the user to contact support; to make it
    self-service, write a Supabase Edge Function that uses the service
    role key server-side and call it from this button.
  - **Password reset flow** (`/forgot-password`) — stubbed with
    instructions for wiring `supabase.auth.resetPasswordForEmail()`.
  - **Payment processing** — the Pricing page displays the $0/$6/$15
    tiers and links to Register, but no payment provider (Stripe,
    Paddle, etc.) is integrated. The `subscriptions` table is ready to
    receive webhook updates once you pick one.

## Troubleshooting a first build

Since this wasn't compiled before hand-off, if `npm run build` errors:

- **Type errors on Supabase query results:** these are almost always a
  mismatch between a `.single()` call and a nullable type — check
  `src/hooks/*.ts` first.
- **Missing module errors:** double check `package.json` — every import
  used in the codebase has a matching dependency listed there.
- **Tailwind classes not applying:** confirm `tailwind.config.js`'s
  `content` array matches your file locations (it's already set to
  `./src/**/*.{js,ts,jsx,tsx}`, which should cover everything here).

## Design system reference

| Token | Value |
|---|---|
| Electric Violet | `#5B2EFF` |
| Signal Teal | `#00D4B8` |
| Deep Ink | `#1A1A2E` |
| Soft Lavender | `#EDE9FF` |
| Slate Grey | `#55597A` |
| Display font | Poppins |
| Body font | Inter |
