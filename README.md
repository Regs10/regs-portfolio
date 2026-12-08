# Aayush Regmi — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4 · GSAP ScrollTrigger · Framer Motion

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Make it yours

| What | Where |
| --- | --- |
| Name, email, GitHub, LinkedIn | `lib/data.ts` → `siteConfig` |
| Projects (title, link, stack, hover image) | `lib/data.ts` → `projects` |
| Experience and education | `lib/data.ts` |
| Skills (logos, colors) | `components/skills/data.ts` |
| Where each skill star sits and what connects | `components/skills/constellation.ts` |
| Your photo | replace `public/profile.svg` (transparent PNG looks best; update `imageSrc` in `components/sections/hero-section.tsx`) |
| Project hover images | replace `public/projects/*.svg` with screenshots, update `image` in `lib/data.ts` |

Set each project's `link` to its Vercel URL once deployed.

## Contact form

The form validates in the browser and again on the server (`lib/contact.ts`), then
sends mail through [Resend](https://resend.com) from a Server Action
(`app/actions/contact.ts`). Without keys it still works and shows a friendly
"not set up yet" message.

1. Create a free Resend account and an API key.
2. Copy `.env.example` to `.env.local` and fill it in.
3. On Vercel, add the same variables under Project → Settings → Environment Variables.

With the default sender (`onboarding@resend.dev`), Resend only delivers to the email
you signed up with, which is exactly what a personal portfolio needs. To send from your
own domain, verify it in Resend and set `CONTACT_FROM_EMAIL`.

## How it is organised

```
app/                 layout (theme script, metadata), page, server action
components/
  layout/            container, scroll progress, theme toggle
  motion/            SectionHeading, RevealGroup, ScrubLine (GSAP)
  sections/          hero, projects, experience, contact, footer
  contact/           form + copy-email button
  skills/            skill data, constellation layout, star node
  ui/                hero, project showcase, skills constellation
hooks/use-gsap-scope.ts   GSAP setup + guaranteed cleanup
lib/                 data, validation, gsap registration, utils
```

### Animation notes

- All GSAP code runs through `useGsapScope`, which wraps `gsap.matchMedia()`. On
  unmount it calls `revert()`, which kills every tween, timeline and ScrollTrigger
  created inside. It also skips animation entirely for visitors who prefer reduced motion.
- Theme: `data-theme` on `<html>`, set by a tiny inline script before first paint (no flash),
  stored in `localStorage`, falls back to the OS setting.
