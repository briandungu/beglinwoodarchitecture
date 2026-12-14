# Before and after: beglinwoods.com redesign

This document compares the live Wix site (https://www.beglinwoods.com, checked 14 December 2026) with the rebuilt site in this repository. All Lighthouse reports are in [`docs/lighthouse/`](lighthouse/); open any `.report.html` file in a browser to see the full report.

## 1. What was wrong with the old site

| Problem | Evidence (14 Dec 2026) | Impact |
| --- | --- | --- |
| Basic pages missing | `/about` and `/contact` return **404** | Visitors and search engines hit dead ends on the two most-guessed addresses |
| Stale content | Footer reads "© 2021"; newest news post is June 2023 | The firm looks inactive, which undermines trust |
| Confusing structure | Sector pages are leftover duplicates with wrong names: `/copy-of-commercial` shows *Educational* work, `/copy-of-educational-1` shows *Hotels and Lodges*, and so on | Unreadable, unshareable links and poor SEO |
| Projects are anonymous photo dumps | Projects appear only as unlabeled gallery images on sector pages | Visitors cannot see or link to a single project |
| No contact form | Contact is a phone number and an email address | Enquiries depend on the visitor's email client |
| Updating requires the website builder | News is updated only through the Wix editor | The root cause of the staleness: nobody updates it |
| Accessibility failures | Lighthouse: buttons and links without accessible names, low contrast, text too small on mobile | Excludes screen-reader and low-vision users |
| SEO gaps | No meta description | Weaker search listings |
| Page weight | 1.9 MB (mobile) and 2.1 MB (desktop) on the homepage | Slow on Kenyan mobile data |

## 2. Lighthouse scores (homepage)

Lighthouse 12.8, run on the same laptop, same day. The new site was measured as a production build (`npm run build && npm start`) on `localhost`.

| | Old (mobile) | **New (mobile)** | Old (desktop) | **New (desktop)** |
| --- | :-: | :-: | :-: | :-: |
| Performance | 43 | **48–57** | 77 | **81–87** |
| Accessibility | 93 | **100** | 89 | **100** |
| Best practices | 96 | **100** | 100 | **100** |
| SEO | 92 | **100** | 92 | **100** |

| Metric | Old (mobile) | **New (mobile)** | Old (desktop) | **New (desktop)** |
| --- | :-: | :-: | :-: | :-: |
| First Contentful Paint | 2.1 s | **1.0–1.5 s** | 0.7 s | **0.5 s** |
| Largest Contentful Paint | 7.3 s | **5.0–5.5 s** | 3.6 s | **1.1 s** |
| Cumulative Layout Shift | 0.033 | **0** | 0.001 | **0.001** |
| Page weight | 1,919 KB | **788 KB (−59%)** | 2,116 KB | **954 KB (−55%)** |
| Failed accessibility/SEO checks | 4 | **0** | 4 | **0** |

The other new pages scored as follows on desktop:

| Page | Accessibility | Best practices | SEO | Performance |
| --- | :-: | :-: | :-: | :-: |
| `/about` | 100 | 100 | 100 | n/a |
| `/contact` | 100 | 100 | 100 | n/a |
| `/projects/dusit-princess-hotel-nairobi` | 99 → fixed to 100 after the run* | 100 | 100 | 85 |

\* The two failures on the project page, an image with redundant alt text and a gallery button whose name did not match its visible label, were fixed after this run.

### Reading the numbers honestly

- **This laptop is slow.** Lighthouse's CPU benchmark scored it at about 800–1,100. A typical developer machine scores 1,500–2,500. Lighthouse slows the CPU a further 4× for its mobile test, so the mobile numbers model a very low-end phone. Performance varied by about 10 points between runs, so the table gives ranges.
- **The mobile performance score is only slightly higher** than the old site's. The new homepage is richer: scroll animation, a pinned project gallery, and 41 real projects. React's start-up work is the main remaining cost (Total Blocking Time). Everything you can see now paints from the server HTML before any JavaScript runs, and the mobile homepage downloads less than half the old page's data.
- **The old site is served from Wix's global CDN; the new one was measured on localhost.** Hosting the new build on a CDN (Netlify or Vercel) would improve its real-world load times further.

### Performance work done during the audit

The first measurement of the new site scored 55 on mobile, with a 10-second Speed Index and 2.2 seconds of Total Blocking Time. These changes improved it:

1. The intro curtain now plays only on tablet and desktop, once per browser session.
2. The hero headline animates with plain CSS, so it no longer waits for JavaScript.
3. Smooth-scrolling (Lenis) is switched off on touch screens, where the phone's native scrolling is better anyway.
4. Hidden sector-preview images are lazy-loaded, so phones never download them.
5. Images are served as AVIF or WebP at the right size for each screen (`next/image`).
6. All small accent text was moved to darker or lighter shades that pass WCAG AA contrast.

## 3. Structural fixes

| Old | New |
| --- | --- |
| `/about` → 404 | `/about`: story and timeline, the four Directors with portraits and biographies, the team, the approach, services |
| `/contact` → 404 | `/contact`: working enquiry form, studio details, map, careers |
| Sector pages named `copy-of-*` | `/projects?sector=educational` etc. Each filter view can be shared by its link |
| No project pages | 41 project pages (`/projects/<name>`) with a full-screen, keyboard- and swipe-friendly gallery |
| Email link only | Enquiry form with validation, a spam trap and rate limiting, emailed to the studio through Resend |
| Wix editor news | One Markdown file per post in `content/news/` (see its README) |
| Old links | 28 permanent redirects from the Wix URLs (`/about-us`, `/copy-of-*`, `/post/*` …) to their new pages |
| No sitemap control | `sitemap.xml` and `robots.txt` generated from the content |
| "© 2021" | The copyright year updates itself |

## 4. How to reproduce

```bash
npm run build
npm start                       # serves http://localhost:3000
npx lighthouse http://localhost:3000/ --view                    # mobile
npx lighthouse http://localhost:3000/ --preset=desktop --view   # desktop
npx lighthouse https://www.beglinwoods.com/ --view              # the old site
```
