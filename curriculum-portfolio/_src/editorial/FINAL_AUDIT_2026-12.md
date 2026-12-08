# Final deployment and editorial consistency audit

Curriculum portfolio, December 2026 editorial revision (Version 1.1). Audited 8 December 2026.

## 1. Deployment findings

- **Repository and live site match.** Every merged revision is deployed. The latest Pages build (commit 1a438fe, PR 17) completed successfully. Fresh requests to the live site return the revised content: for example, the "Fourteen work samples" heading, the "Barbara Zá Franks" name form and the personal email.
- **Cause of the discrepancies: cached copies.** A fetch of `work-samples.html` without a cache-busting parameter returned a stored copy dated 24 November 2026. That copy still showed "Eleven work samples", "Dr. Barbara Zá Franks, EdD" and the former company email. The same page requested with a query string returned the current version. GitHub Pages allows browsers and intermediate caches to keep pages for up to 10 minutes, and some services keep copies longer.
  - Remedy: a hard refresh (Ctrl+Shift+R, or Cmd+Shift+R on a Mac) or a private window.
- **No outdated generated files.** All HTML pages and all 23 portfolio PDFs were rebuilt from the revised sources in this pass.
- **Incomplete revisions.** A small number of navigation labels, pathway names, short sample titles and framework table entries had not been standardised. They are corrected in this pass (sections 2 and 3).

## 2. Standards applied site-wide (curriculum portfolio)

| Item | Standard |
|---|---|
| Name and credential | Barbara Zá Franks, Ed.D. (header, footer, PDF footers, PDF metadata, bylines on original texts, rights statements, page titles) |
| Degree | Doctor of Education in Leadership; in degree lists, Doctor of Education (Ed.D.) in Leadership |
| Contact email | bzafranks@gmail.com, in the footer of every page and in the footer of every portfolio PDF except the two student handouts |
| Navigation | Header and footer use the same six labels: Overview, Methodology, Work samples, Alignment, References, Downloads |
| Pathway names | Curriculum and ELA; Editorial Quality Assurance; Quality Assurance Leadership; Instructional Design; AI Content Evaluation (used in headings, page titles, cards, landing-page links, download buttons and the downloads list) |
| Short sample titles | One short title per sample, used in pathway lists, the downloads list and each design page's eyebrow |
| Classifications | Four labels, unchanged: independently developed professional work sample; simulated professional case study; AI-generated content evaluation case study; process demonstration with illustrative feedback |
| Footer and copyright | "Version 1.1 · December 2026 editorial revision · © 2026 Barbara Zá Franks, Ed.D. All rights reserved." |
| PDF footer | Name, email, "Independent demonstration sample", version, page number |

## 3. Page-by-page audit

| Page | Changes in this pass | Status |
|---|---|---|
| Overview (`index.html`) | Degree wording restored to "Doctor of Education in Leadership"; pathway link labels standardised; name and credential | Resolved |
| Methodology (`how-i-design.html`) | End-user review claim corrected (section 4); all 17 framework table entries rewritten in formal register (for example "get their own module", "Cut what does not serve the goal", "I use WCAG as a checklist"); "design document approved" changed to "completed"; AI paragraph tightened | Resolved |
| Work samples | Card copy revised in four cards ("shows method, not track record", "earned its place", "in my own words"); usability "plan" corrected to "test plan" | Resolved |
| Alignment | Reviewed; no informal terminology found; proposed modules already labeled | No change needed |
| References | Name and credential in the rights statement | Resolved |
| Downloads | Selection names and sample titles standardised | Resolved |
| Pathway: Curriculum and ELA | Name standardised; short titles | Resolved |
| Pathway: Editorial Quality Assurance | Name standardised; "the one revision it forced", "Running QA across a team" and similar phrasing revised | Resolved |
| Pathway: Quality Assurance Leadership | Name standardised; subject-matter-expert sentence revised | Resolved |
| Pathway: Instructional Design | Name standardised; "usability test" corrected to "usability test plan"; related-sample labels revised | Resolved |
| Pathway: AI Content Evaluation | Name standardised; audience description revised | Resolved |
| WS1 | Name and credential in the rights log; eyebrow | Resolved |
| WS2 | Name and credential in the rights table; eyebrow | Resolved |
| WS3 | "earned its place" and "gets" revised; eyebrow | Resolved |
| WS4, WS5, WS6, WS11, WS14 | Eyebrow standardised; prose reviewed after the previous pass | Resolved |
| WS7 | Severity definitions: "fixed" changed to "corrected"; AI evidence unchanged | Resolved |
| WS8 | Severity definition: "fixed" changed to "corrected" | Resolved |
| WS9 design document | "usability test" corrected to "usability test plan"; WCAG statement and pre-launch checklist marked as planned, not conducted (section 4); one sentence revised | Resolved |
| WS10 | Four sentences in the author's evaluation revised; AI outputs and prompts unchanged | Resolved |
| WS12 design document | WCAG statement specifies what was checked and states that testing with assistive technology users has not been conducted | Resolved |
| WS13 design document | Same as WS12 | Resolved |
| WS9, WS12 and WS13 working lessons | Student-facing text unchanged | Preserved |
| Original texts and decodable readers | Byline credential only | Preserved |
| CV (PDF and Word) | "Barbara Zá Franks, Ed.D." on every page; "Doctor of Education (Ed.D.) in Leadership"; "M.Ed." and "B.A." for consistency; old file address kept as a copy | Resolved |

## 4. Verification of claims

| Claim | Status | Action |
|---|---|---|
| Review with a representative end user before publication (Methodology) | **Not documented**; no end-user review has taken place | Reworded as part of the methodology, planned rather than completed, with a link to the WS9 usability test plan |
| WS9 usability test | Plan only | Every reference now reads "usability test plan" |
| WS9 accessibility and pre-launch checklist | Not conducted; the course has not been delivered | Stated explicitly |
| WS12 and WS13 learner paths "run in an automated browser test" | **Documented**; re-run in this audit, all paths pass | Retained |
| WS12 and WS13 WCAG checks (contrast, keyboard, focus, reflow at 320 px) | **Documented**; automated checks re-run in this audit (no contrast failures; keyboard sequence passes; 0 px overflow at 320 px) | Clarified as author checks; testing with assistive technology users stated as not conducted |
| WS6 reliability and validity | Already stated as not established (no field test) | Retained |
| Instructional effectiveness and learner outcomes | No claims made; the landing page states that no sample has been implemented | Retained |
| WS9 subject-matter-expert review | Already stated as not yet conducted | Retained |
| Human verification of facts in original texts (WS2) | Documented through the facts-checked column and cited sources | Retained |
| AI evidence (WS7, WS10) | Unedited; presented as generated | Preserved |

## 5. Quality assurance of the build

- **Internal links:** 1,126 internal links checked across the whole site, 0 broken in the curriculum portfolio. One broken stylesheet link exists on the main site's `design-system.html`; it predates this audit and lies outside the portfolio.
- **Pages:** every curriculum portfolio page was checked at 390 px and 1,280 px. There are no heading skips, no low-contrast text and no console errors, and the checked pages show no horizontal overflow at 320 px.
- **Interactive lessons:** all five WS12 paths and all five WS13 paths pass, and keyboard operation was confirmed.
- **PDFs:** a text scan of all 23 portfolio PDFs and the CV finds no "Dr. Barbara", "Barbara Z.", "EdD", "Doctorate", former email or "Version 1.0".

## 6. Items requiring the author's decision

1. **Credential outside the curriculum portfolio.** Resolved at the author's direction: "Barbara Zá Franks, Ed.D." now appears across the whole site (main pages, project pages, the public-sector AI section and its PDF). Degree entries read "Doctor of Education (Ed.D.) in Leadership".
2. **Email outside the curriculum portfolio.** The main site and the public-sector AI section keep their current addresses, as instructed on 8 December. No address was changed outside the portfolio.
3. **Student handouts.** The two printable student handouts carry no contact footer, which is appropriate for student materials.
