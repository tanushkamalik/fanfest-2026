# FanFest 2026 — Replica (Full Stack Assignment)

A close functional/visual replica of https://fan-fest-2026.vercel.app/, built with
**Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + lucide-react**.

Includes every section from the reference: hero, "What Is FanFest 2026" feature
cards, Creator Perks, Eligibility chips, Application Timeline, the full multi-part
Apply form (with **live email/phone validation**), FAQ accordion, and footer —
plus a small Next.js API route (`/api/apply`) so the form is genuinely full-stack.

---

## 1. Requirements

- Node.js **18.18+** (Node 20 LTS recommended)
- npm (comes with Node)

## 2. Setup — run locally

```bash
# 1. Unzip / open this folder, then install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in your browser
http://localhost:3000
```

That's it — no other configuration needed. `npm run dev` is only for local
development; once deployed (step 4), nobody needs npm at all, they just open
the link.

## 3. Project structure

```
src/
  app/
    layout.tsx          Root layout, fonts, metadata
    globals.css          Tailwind import + design tokens (@theme block)
    page.tsx              Assembles all sections
    api/apply/route.ts   POST endpoint that validates + logs applications
  components/
    Header.tsx            Sticky nav, mobile menu
    Hero.tsx               Headline, CTAs, stats
    About.tsx               "What Is FanFest 2026" feature cards
    Perks.tsx                 "Creator Perks" numbered cards
    Eligibility.tsx            Niche chip cloud
    Timeline.tsx                 Application timeline (4 steps)
    ApplyForm.tsx                  Full creator application form
    FAQ.tsx                          Accordion
    Footer.tsx
    Reveal.tsx                        Scroll-reveal wrapper (shared)
    MobileApplyFab.tsx                  Floating mobile "Apply" button
  lib/
    validation.ts    Shared email/phone regex + validators
    useReveal.ts       IntersectionObserver hook for scroll animations
```

## 4. Deploy (Vercel — recommended, free)

1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com → **Add New → Project** → import that repo.
3. Framework preset auto-detects as **Next.js** — leave all settings default.
4. Click **Deploy**. In ~1 minute you'll get a public URL like
   `https://your-project-name.vercel.app`.
5. That URL works for anyone, on any device, with nothing installed —
   `npm run dev` is never involved once it's deployed.

Alternative hosts that work identically for a Next.js app: **Netlify**,
**Render**, or **Railway** (all auto-detect Next.js and run `npm run build`
+ `npm start` for you).

## 5. Form validation behaviour

- **Email**: validated live as you type / when you leave the field. Invalid
  format → red border + inline error message, and it's re-checked on submit
  so it can't be skipped.
- **Phone**: optional, but if you type anything, it must be a real-looking
  number (7–15 digits, optional `+`, spaces/dashes/parentheses allowed).
  Invalid input → red border + inline error message.
- **Platform checkboxes**: at least one must be selected, or submission is
  blocked with an inline message.
- All other `*` required fields use native HTML5 `required` validation.

The same validators (`src/lib/validation.ts`) are reused server-side in
`src/app/api/apply/route.ts`, so invalid data is rejected even if someone
bypasses the browser (e.g. calls the API directly).

## 6. Notes on accuracy vs. the reference

This was built to prioritize **structural and functional accuracy** — same
sections, same order, same form fields, same copy, same interactions
(sticky header, mobile menu, scroll-reveal, FAQ accordion, timeline) — over a
visual reinvention. The color palette (dark background, violet→pink accent
gradient) is a best-effort match made without a live side-by-side screenshot
tool; every color is centralized in one place —
`src/app/globals.css` under the `@theme` block — so if you compare against
the live reference and find the exact hex values differ, you only need to
edit that one block to match it exactly.

## 7. Extending the backend

`/api/apply` currently validates and logs each submission (visible in your
terminal / hosting provider's function logs). For a real deployment you'd
typically swap the `console.log` for one of:
- Sending the payload to an email service (Resend, SendGrid)
- Writing to a database (Postgres, MongoDB, Supabase)
- Forwarding to a spreadsheet/CRM webhook (Airtable, Google Sheets)

---

## Submission checklist (per assignment instructions)

- [ ] Upload this entire folder (source code) to a Google Drive folder
- [ ] Include this `README.md`
- [ ] Add a `Hosted_Link.txt` file containing your deployed Vercel/Netlify URL
- [ ] Set the Google Drive folder sharing to **"Anyone with the link can view"**
- [ ] Submit only the Google Drive folder link
