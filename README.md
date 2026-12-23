# Optometry Practice Booking Website: "Chart" Starter

A finished booking website for a one-optometrist practice that also sells glasses, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Lark & Lens Optometry**, a fictional optometry practice in Portland, Oregon (America/Los_Angeles, USD, en-US).

A website that is an eye chart. The headline gets smaller line by line over a street that is out of focus, and a round trial lens the visitor can move shows the same street sharp, with the street sign readable. The frames hang in rows of one, two, three, five and seven, the exams step down in size with their prices, and the instrument from the exam room helps people who do not know what to book.

- **First screen**: an eye chart over a blurred street, and a trial lens that brings it into focus. It follows the mouse, a finger can take it by its red handle, and the arrow keys read the chart line by line.
- **The wall**: eighteen pairs of glasses on five rails, one photograph from edge to edge.
- **Exams and prices**: names from very large to small, each with its price, its length and Book.
- **Better with one, or two?**: the instrument itself with two windows. At most three questions, then the visit to book.
- **Bring, take home**: two short lists printed inside one pair of glasses as wide as the page.
- **Questions**: the small print, set at the size of a headline.
- **Online booking**: One booking is one visit for one person, with one optometrist. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: visits, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** White, black and the two bars of the red and green test. Chivo in its blackest and lightest weights, Chivo Mono for minutes. Wet Portland streets, blackened steel, oak and tortoiseshell.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page names no doctor and claims no licence, training, association, award or years of practice. Add your licence line and the optometrist's name and credentials in your own words, as your state asks for them.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Comprehensive Eye Exam | 40 min | 10 min | $145 |
| Contact Lens Exam & Fitting | 50 min | 10 min | $185 |
| Dry Eye Consultation | 40 min | 10 min | $130 |
| Kids’ Eye Exam | 30 min | 10 min | $110 |
| Frame Styling Session | 30 min | 0 min | free |
| Glasses Adjustment | 15 min | 0 min | free |

Hours: Tuesday 09:00–17:30 · Wednesday 09:00–17:30 · Thursday 11:00–19:30 · Friday 09:00–17:30 · Saturday 10:00–16:00. Times every 30 minutes, 2 hours' notice, up to 90 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5413
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
