# Final Quality Assurance Report: Editorial Revision

Date: 8 December 2026. Branch: `claude/landing-new-samples` (PR #13). Not yet published.

## Pages and files reviewed

- Curriculum portfolio: all 28 page sources in `_src/pages`, the sample registry (`samples.mjs`), the page builder (navigation, footer, disclosure), the handouts and all 23 generated PDFs.
- Main site, project pages, templates, READMEs and the public-sector AI section, for the name form only.

## Revisions implemented

See `EDITORIAL_AUDIT.md` for the item-by-item record. In summary:

1. **Name:** "Barbara Zá Franks, EdD" throughout the repository and in every PDF.
2. **Landing page:** professional statement, professional background, areas of professional expertise and the AI oversight statement, based on the review and checked against the CV.
3. **Methodology:** retitled and reframed; table headings revised; the editorial section now distinguishes content, instructional and technical quality assurance.
4. **Titles and classifications:** all 14 samples carry formal descriptive titles; the four classification labels use the review's names.
5. **Pathways:** formal, competency-focused framing; QA leadership now presents transferable leadership experience.
6. **Consistency:** grade ranges (K–5), sample order, terminology in design commentary, assessment and accessibility claims, references.
7. **Governance:** `EDITORIAL_STYLE_GUIDE.md` and `CLAUDE.md` at the repository root.

## Professional voice improvements

Framing and commentary now use complete sentences, precise terminology and measured claims, with no contractions or em dashes in professional prose. First person is used for methodology and design rationale.

## Preserved without change

- Student-facing text: reading passages, decodable readers, lesson screens, video narration, student directions and dialogue.
- Teacher-facing scripts and routines, except for contractions in teacher notes.
- Unedited AI outputs and prompts in WS7 and WS10.
- Site architecture, visual design, navigation, sample identifiers, file names, interactive lessons, scoring logic and accessibility features.

## Verification

- **Internal links:** 703 checked, 0 broken.
- **Pages:** every curriculum portfolio page loaded at 390 px and 1280 px with no horizontal overflow, no low-contrast text and no console errors.
- **Interactive lesson:** all five WS13 learner paths pass at both widths.
- **PDFs:** all rebuilt from the revised sources, so their content matches the website; a text scan finds no "Dr. Barbara" or "Z. Franks".

## Outstanding issues requiring clarification

1. The review proposed "more than 18 years"; the CV states 18 years, and the site uses "18 years".
2. The review's proposed wording used British spelling; the curriculum portfolio uses American English because it is aligned to U.S. standards, as the review itself recommends for U.S.-focused work.
3. Resolved: the CV is now `Barbara-Za-Franks-CV.pdf`; a copy remains at the old address so links already shared continue to work.
4. Resolved: the CV PDF now reads "Doctorate of Education (EdD) in Leadership", and its running header reads "Barbara Zá Franks, EdD". It was regenerated from the author's Word source.

## Second revision pass

- **Design documents WS1–WS14:** the challenge, design rationale and reflection prose was revised to the formal academic register (88 passages). Student-facing text, teacher materials and the AI evidence in WS7 and WS10 were not changed.
- **Credentials:** "Doctor of Education" now reads "Doctorate of Education" on the landing page, About page, résumé and public-sector AI section, at the author's request.
- **Heading structure:** a visually hidden h3 label now precedes each AI draft in WS7 and WS10, so the page outline no longer skips a level; the evidence partials are unchanged.

## Substantive changes requiring approval

None to curriculum, assessment items, scoring logic or interactive behavior. One short note was added to WS6 on the scope of alignment claims, and a short table was added to the methodology page; both are editorial clarifications recommended by the review.
