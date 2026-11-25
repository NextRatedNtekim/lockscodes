# LocksCodes portfolio

Next.js 15 (App Router) + Tailwind v4 + Motion + three.js.

```
npm install
npm run dev
```

## Structure
```
src/
├── app/            page.tsx, about/, projects/, experience/, contact/, loading.tsx, seo routes
├── components/
│   ├── layout/     Navbar (scroll progress, mobile menu), Footer
│   ├── home/       Hero, ParticleOrb (three.js), OrbSkeleton, Introduction, ProjectShowcase, Capabilities, Founder, CurrentFocus, FinalCTA
│   ├── about/  projects/  experience/  contact/
│   └── ui/         Skeleton, SafeImage, Reveal, ScrollWords, ButtonLink, PageHeader
├── content/site.ts all copy and data. Empty strings are hidden by the UI
└── lib/            seo.ts (metadata + JSON-LD), og.tsx, cn.ts
```

## Tweaking the orb
Top of `src/components/home/ParticleOrb.tsx`: `COLOR_A` / `COLOR_B` (use `#3ec6ff` for the cyan orb) and `COUNTS`.
Mobile and low-core devices automatically render half the particles. Reduced-motion users get a near-static orb.

## Contact form
Copy `.env.example` to `.env.local` and fill the three EmailJS values.
Template variables: from_name, reply_to, subject, message, project_type, budget, timeline.
