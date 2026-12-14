# Beglin Woods Architects: website redesign

A redesign of [beglinwoods.com](https://www.beglinwoods.com), the website of a Nairobi architecture practice founded in 1991. It was made as a CAT exercise: find a website that is poorly maintained and improve it.

**Full before-and-after audit, with Lighthouse reports: [docs/AUDIT.md](docs/AUDIT.md)**

| | Old site | Redesign |
|---|---|---|
| Lighthouse accessibility (mobile / desktop) | 93 / 89 | **100 / 100** |
| Lighthouse SEO | 92 | **100** |
| Desktop Largest Contentful Paint | 3.6 s | **1.1 s** |
| Homepage weight (mobile) | 1.9 MB | **0.79 MB** |
| `/about`, `/contact` | 404 | **Real pages** |
| Projects | Unnamed photos | **41 named project pages** |
| News | Last updated June 2023, Wix editor only | **One Markdown file per post** |

## What was wrong with the old site (December 2026)

| Problem | Evidence |
|---|---|
| Stale content | Footer still says "© 2021". The newest news post is from June 2023. |
| Broken pages | `/about` and `/contact` return 404. |
| Leftover template pages | The menu links to Wix duplicates: "Residential Houses" opens `/copy-of-residential-apartments`, and "Hotels and Lodges" opens `/copy-of-educational-1`. |
| Mismatched URLs | The Capital M award post lives at `/post/our-inside-secrets`. |
| Anonymous projects | Projects are unlabeled images inside sector galleries; no single project can be viewed or shared. |
| Weak hierarchy | The homepage opens with a 68-image slideshow and three paragraphs of text. No headline, no call to action. |
| No working enquiry route | Contact is a phone number and an email link. |
| Locked into a website builder | News can only be updated through the Wix editor, which is why it stopped. |

## The site

| Page | What it does |
|---|---|
| `/` | Intro curtain (once per session, desktop), hero slideshow of named projects, the practice manifesto revealed as you scroll, a pinned horizontal gallery of eight featured projects, the seven sectors with a cursor-following preview, services, approach, Directors, latest news, enquiry form |
| `/projects` | All 41 projects, with sector filter chips. The filter is kept in the URL (`/projects?sector=educational`), so each view can be shared |
| `/projects/[slug]` | One page per project: facts, breadcrumb, an editorial photo grid, a full-screen lightbox (← → Esc, swipe, focus trapped), related projects, previous/next |
| `/about` | Story and timeline since 1974, the four Directors with portraits and full biographies, the team, the approach, the services |
| `/contact` | Enquiry form, studio details and map, careers |
| `/news`, `/news/[slug]` | News generated from Markdown files |
| Old Wix URLs | 28 permanent redirects (`/about-us`, `/copy-of-*`, `/post/*` …) so old links still work |

Accessibility: semantic landmarks, a skip link, visible focus rings, an accessible menu and lightbox, form errors announced and focused, WCAG AA contrast, and full `prefers-reduced-motion` support. Smooth scrolling is off on touch screens, where native scrolling is better.

## Updating news (for the studio)

News lives in `content/news/`, one Markdown file per post. To publish:

1. Copy an existing post and rename it `YYYY-MM-DD-short-title.md`.
2. Change the details between the `---` lines: title, date, category, cover image, one-sentence excerpt.
3. Write the post below in plain text (Markdown).
4. Publish. The newest four posts appear on the homepage automatically.

Step-by-step instructions are in [content/news/README.md](content/news/README.md). Projects are listed in `src/lib/projects-data.ts`, and their photos go in `public/images/projects/<slug>/`.

## Contact form email

The form posts to `src/app/api/contact/route.ts`. The server checks every field again, ignores spam bots (a hidden honeypot field), limits each visitor to 5 messages per 10 minutes, and sends the enquiry through [Resend](https://resend.com) with *reply-to* set to the visitor.

```bash
cp .env.example .env.local
# then set RESEND_API_KEY and CONTACT_TO_EMAIL (use your own inbox for a demo)
```

Without those two values the form still validates, but it runs in **demo mode**: it tells the visitor honestly that the message was not sent.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, static generation for every page, one API route) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (design tokens in `src/app/globals.css`) |
| UI animation | Motion (`motion/react`): reveals, preloader, slideshow, menus, filter, lightbox |
| Scroll animation | GSAP + ScrollTrigger (`@gsap/react`): horizontal pinning, scrubbed text, parallax |
| Smooth scroll | Lenis, synced to the GSAP ticker (desktop only) |
| Content | Typed TypeScript modules for projects and copy; Markdown + `marked` for news |
| Email | Resend REST API |
| Fonts | Fraunces (display serif) + Inter (text), via `next/font` |
| Images | `next/image` (AVIF/WebP, responsive sizes) |

## Run it

```bash
npm install
npm run dev               # development, http://localhost:3000
npm run build && npm start   # production build, http://localhost:3000
```

## Project structure

```
content/news/          news posts (Markdown) + how-to README
docs/                  AUDIT.md and Lighthouse reports
src/
  app/                 pages: /, /projects, /about, /contact, /news, api/contact, sitemap, robots
  components/          page sections and shared UI (Header, Footer, Gallery, ProjectsBrowser …)
  components/ui/       Reveal, SectionLabel, SmartLink
  lib/content.ts       site copy, directors, team, contact details
  lib/projects*.ts     the 41 projects and helpers (sectors, featured, neighbours)
  lib/news.ts          reads and renders content/news
  lib/lenis.ts         smooth scroll and section scrolling
public/images/         photography (projects/<slug>/, directors/)
```

## Content and credits

All text, project photography, portraits and contact details belong to Beglin Woods Architects Kenya Ltd and are taken from their current public website. They are used here only for this academic redesign exercise. The news posts are short summaries written for this exercise, with links to the original articles. This is not the firm's official website.
