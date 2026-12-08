# Aayush Regmi — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4 · GSAP ScrollTrigger · Framer Motion

## Run it

```bash
npm install
npm run dev        # http://localhost:3000

```

## Make it yours

| What                                         | Where                                                                                                                  |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Name, email, GitHub, LinkedIn                | `lib/data.ts` → `siteConfig`                                                                                           |
| Projects (title, link, stack, hover image)   | `lib/data.ts` → `projects`                                                                                             |
| Experience and education                     | `lib/data.ts`                                                                                                          |
| Skills (logos, colors)                       | `components/skills/data.ts`                                                                                            |
| Where each skill star sits and what connects | `components/skills/constellation.ts`                                                                                   |
| Your photo                                   | replace `public/profile.svg` (transparent PNG looks best; update `imageSrc` in `components/sections/hero-section.tsx`) |
| Project hover images                         | replace `public/projects/*.svg` with screenshots, update `image` in `lib/data.ts`                                      |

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

#
