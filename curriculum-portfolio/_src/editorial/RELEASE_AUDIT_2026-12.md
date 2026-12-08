# Final release audit: curriculum portfolio

Version 1.1, December 2026 editorial revision. Audited 8 December 2026. This was a targeted verification and refinement pass, not a rewrite or redesign.

## 1. Deployment verification

- **Method.** Each merge triggers a GitHub Pages build, and the build status was confirmed for every merge. Live pages were requested with a cache-busting query string so that cached copies were excluded.
- **Cause of the differing versions.** Stored copies from 24 November 2026 were served by external caches. They do not reflect the deployed files, and no content was revised solely because of a cached copy.
- **Checks on every generated page (28 HTML pages):**
  - name: Barbara Zá Franks, Ed.D.
  - degree: Doctor of Education in Leadership, on the overview page
  - footer: "Version 1.1 · December 2026 editorial revision · © 2026 Barbara Zá Franks, Ed.D. All rights reserved."
  - navigation: Overview, Methodology, Work samples, Alignment, References, Downloads
  - pathway titles: Curriculum and ELA, Editorial Quality Assurance, Quality Assurance Leadership, Instructional Design, AI Content Evaluation
  - contact: bzafranks@gmail.com
- **Downloads.** All 23 PDFs were regenerated from the same source commit as the HTML. Their footers carry the same name, email and version.

## 2. Editorial corrections in this release

| Area | Correction |
|---|---|
| Methodology | The author's seven recommended phrasings were applied (text complexity, dedicated vocabulary module, assessment evidence first, extraneous load, six encounters, beyond participant satisfaction, WCAG reference). |
| Methodology accuracy | The Simple View of Reading now states that limitations in either component constrain overall comprehension. Retrieval practice is described as contributing to long-term retention, "under many conditions" more durably than rereading. The adult learning entry no longer generalizes about self-direction. Knowledge building now reads "can be developed systematically" rather than "most efficiently". |
| End-user review | The methodology describes end-user review as part of the method, planned but not completed for these samples. No end-user review or usability test has taken place. |
| Work sample catalogue | The author's nine revisions were applied (WS2, WS3, WS4, WS6, WS7, WS8 ×2, WS10, WS13). The WS6 card now reads "designed to measure its target standard". |
| WS7 | The opening paragraph was replaced with the author's text. "Clean final" became "final revised version" in the heading, card, metadata, pathway, downloads and proof note. |
| WS8 | The opening was replaced with the author's two paragraphs, and the simulation notice was revised. "Run end to end" and "ship" were replaced. |
| WS9 | The challenge statement was replaced with the author's two paragraphs; the research citations were retained. "Designed end to end" was replaced. |
| WS12 | "Designed and built end to end" was replaced. |
| WS13 | The work is described as "designed for independent completion by students in Grades 2–3" in the card, opening and metadata. |
| Disclosures | The page disclosure, the overview page, the footer and the references rights statement now all name the unedited AI evidence in WS7 and WS10. |
| Footer | The author's disclaimer text is used verbatim. |

## 3. Technical tests completed

**Automated tests** (headless Chromium, run on the built files that were deployed):

| Test | Result |
|---|---|
| Internal links and anchors across 28 pages | 719 links, 99 anchors, 0 broken |
| All pages at 390 px and 1,280 px: heading order, text contrast, console errors, horizontal overflow, read-aloud control | 56 page loads, 0 issues |
| All pages at 320 px (reflow) | 0 pages with horizontal overflow. A 2 px overflow on WS5 and WS8 was found and fixed. |
| WS12 interactive lesson: 5 learner paths, scoring, mastery rules, targeted re-instruction, recorded events | All pass |
| WS13 interactive lesson: 5 learner paths at 390 and 1,280 px, including the hint, re-teach and second-form paths | 10 of 10 pass |
| Keyboard operation (WS12, WS13): tab order, focus on new headings, buttons activated by Enter and Space, live-region feedback, accessibility toolbar | Pass |
| 23 PDFs and 5 role selections | All open; 484 pages; text scan clean (no "EdD", "Doctorate", former email, "Version 1.0", "Dr. Barbara" or "clean final") |
| Print formatting | PDFs are generated from the print stylesheet (US Letter, site chrome hidden, page footer with name and page numbers) |

**Manual checks:** the deployed pages were spot-checked by fetching them with cache-busting.

**Not tested:**
- Screen-reader testing with assistive technology
- Testing with learners or end users
- Testing on physical mobile devices
- Live video playback: WS13 uses an illustrated, narrated scene sequence with captions and a transcript, which the path tests exercise
- External citation links, which could not be re-checked from this environment; citations were verified on 24 November and 8 December 2026

## 4. Unresolved factual or methodological concerns

None identified in the portfolio text. Two items remain for the author's confirmation:
- Resolved: the author confirmed that her work routinely undergoes human quality assurance review; the methodology now states this, and states that end-user review is planned for these samples
- the Section 6 application materials, which are reviewed separately

## 5. Accessibility limitations

- WCAG 2.2 AA is used as a design and review reference only; formal conformance has not been independently verified.
- No testing with screen-reader users or students who use assistive technology has taken place.
- The WS9 pre-launch checks are planned and have not been completed.

## 6. Deployment and readiness

The release is deployed once the author approves the merge, after which the live site is re-verified. Subject to that verification, the portfolio is ready for professional recruitment use. The only qualifications are the stated limitations above, all of which are disclosed on the relevant pages.
