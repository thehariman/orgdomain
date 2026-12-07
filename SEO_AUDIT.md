# Thiranex.org SEO Audit, Implementation & Plan (2026-12-05)

## 1. Audit summary
| Area | Finding | Action |
|---|---|---|
| Thin/duplicate pages | ~685 district pages shared one template with only the place name changed; ~73 keyword-list pages (~19k keyword strings) I generated earlier were list-only. Google's spam policies treat this as scaled thin content and it can hurt the whole domain. | **Set `noindex, follow`** on all of them and **removed from the sitemap**. Pages still work and pass link equity. |
| Location pages | 36 states/UTs and 10 priority cities were identical in structure | Each now has unique title/description, a location-specific intro, FAQ, breadcrumbs, OG/Twitter and BreadcrumbList JSON-LD |
| Titles/meta | Home title OK; no OG/Twitter/schema on location pages | Home title/description rewritten (AICTE wording kept accurate) |
| Schema | Home already had Organization, WebSite, FAQPage | Added BreadcrumbList + Article/WebPage on new pages. **No** Course, JobPosting, ratings or accreditation schema (not eligible/verified) |
| Sitemap | 805 URLs incl. thin pages | Rebuilt: 61 indexable URLs only |
| robots.txt | Fine | Simplified; sitemap declared |
| 404 | None | `404.html` added (noindex). Configure host to serve it |
| Internal links | Home linked only to district pages | Home now links to guides, landing pages, key cities |
| Images | Hero is WebP with width/height, `fetchpriority=high`; logo/seal loaded from thiranex.in | Host logo locally (done for new pages: `logo.png`); consider AVIF/resizing logo (37 KB) |
| Needs live access (not verifiable here) | HTTPS/redirects, www vs non-www, Core Web Vitals (LCP/INP/CLS), JS rendering, indexing status | Check in Search Console and PageSpeed Insights after deploy |
| Domain split | Registration/login/privacy/terms live on **thiranex.in**, content on **thiranex.org** | Pick one canonical brand domain long-term; 301 the other |
| Redirects | Old `/internships/...` and `/keywords/...` URLs no longer exist | Add 301s from `/internships/x.html` to `/x.html` if they were ever indexed |

## 2. AICTE wording policy (implemented)
Pages say "registered employer on the AICTE National Internship Portal". They never say Thiranex programmes or certificates are AICTE-approved, and every new page carries a transparency note. Do not add "AICTE approved internship" claims without written authorization.

## 3. Keyword research
See [keyword_map.csv](keyword_map.csv). **No search volume or difficulty figures are included**, because none were measured and inventing them would be misleading. Fill those columns from Google Keyword Planner (free with an Ads account), Search Console (real impressions after 2 to 4 weeks) and Ahrefs/Semrush if you have them. Priority below is a judgement from intent and relevance only.

## 4. Primary keyword to page mapping
| Page | Primary keyword |
|---|---|
| / | free internship with certificate for students |
| /aicte-internship.html | AICTE internship portal |
| /online-internship-for-students.html | online internship for students |
| /free-internship-with-certificate.html | free internship with certificate |
| /internship-for-cse-students.html | internship for CSE students |
| /python-internship.html | python internship for students |
| /ai-ml-internship.html | AI ML internship for students |
| /full-stack-development-internship.html | full stack development internship |
| /internships-in-{state}.html | free internship in {state} |
| /internships-in-{city}.html (10 cities) | free internship in {city} |
| Articles (4 published) | see keyword_map.csv |

## 5. Internal linking strategy
- Home to AICTE guide, 6 landing pages, 3 big cities, guides hub.
- Every article links to its landing page and the AICTE guide; landing pages link back to each other and to guides.
- City pages link to their state; state pages link to the AICTE guide and online internship page.
- Keep anchors descriptive and varied, not exact-match repeated.

## 6. 30-day content plan (4 of 12 articles already published)
| Week | Publish |
|---|---|
| 1 | Best Online Internships for Engineering Students; Free Internship with Certificate for College Students (expand existing page with FAQs) |
| 2 | How to Apply for an Internship as a Fresher; Internship Opportunities for CSE Students (deep version) |
| 3 | Python Internship for Students (guide); Machine Learning Internship for Beginners |
| 4 | Artificial Intelligence Internship for Students; Full Stack Development Internship (guide); add 2 to 3 more unique city pages (Kochi, Jaipur, Kolkata) only if you can write real local content |
Each article: 900+ words, original examples, link to 2 to 3 Thiranex pages, updated date. Add real student testimonials (with permission) and team/leadership details to a proper About page; I did not invent any.

## 7. E-E-A-T gaps (need your input)
Verifiable items to add: legal entity details (LLP number), registered address, phone, named leadership, real testimonials, partner colleges, MSME certificate copy. None were fabricated.

## 8. 24-hour checklist (no guarantee of indexing or rankings)
1. Deploy the folder; confirm `/sitemap.xml`, `/robots.txt`, `/404` and key file load (HTTPS).
2. Search Console: add `https://thiranex.org` (Domain property), submit `sitemap.xml`.
3. URL Inspection, "Request indexing": `/`, `/aicte-internship.html`, `/online-internship-for-students.html`, `/free-internship-with-certificate.html`, `/internship-for-cse-students.html`, `/internships-in-tamil-nadu.html`, `/internships-in-chennai.html`.
4. Run `submit_indexnow.ps1` (Bing and others).
5. Check Coverage/Pages report for "Duplicate", "Alternate canonical", "Crawled, not indexed".
6. Test mobile in PageSpeed Insights; note LCP, INP, CLS.
7. Rich Results Test on `/` and `/aicte-internship.html`.
8. Set up 301s from old `/internships/*` paths if applicable.
9. Week 1 to 4: watch impressions, queries and indexed counts; add content to pages that get impressions but low clicks.


## 9. Domain pages added (2026-12-07)
12 deep domain pages (2,300 to 2,900 words each, unique skills/tools/projects/interview Q&A/FAQ) generated from `_build/` (`node _build/build.js`; **do not deploy `_build/`**). Hub: `/internship-domains.html`. New: java, web-development, software-development, cloud-computing, ui-ux-design, digital-marketing. Rewritten from thin 250-word pages (same URLs): python, ai-ml, full-stack-development, data-analyst-internship-free, cyber-security-internship-free. Each has Article + BreadcrumbList + FAQPage JSON-LD, visible FAQ, TOC and links to sibling domains. Sitemap now 75 URLs; internal links added to home, guides and the CSE page. No Course/rating/AICTE-approval claims, no stipend/placement/duration promises.
Still needs you: real student testimonials, confirmed programme durations per domain (then add to each `thiranexIntro`), a Search Console "Request indexing" for the hub and the 11 domain pages, and measured search volumes in `keyword_map.csv`.
